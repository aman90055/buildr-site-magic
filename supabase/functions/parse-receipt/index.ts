import type {} from "../_shared/ai-gateway/models.d.ts";
import { streamResponse, GatewayError } from "npm:@lovable.dev/ai-gateway";
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.23.8";
import { checkDailyAiQuota, dailyLimitResponse } from "../_shared/aiQuota.ts";

const CATEGORIES = [
  "Software & SaaS",
  "Office Supplies",
  "Travel",
  "Meals & Dining",
  "Utilities",
  "Marketing",
  "Professional Services",
  "Equipment",
  "Other",
] as const;

const requestSchema = z.object({
  imageData: z
    .string()
    .min(20, "Receipt image is required")
    .max(10_000_000, "Image too large (max 10 MB)")
    .refine((d) => d.startsWith("data:image/"), "Image must be a data URL"),
  fileName: z.string().max(255).optional(),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return json({ error: "Please sign in to scan receipts." }, 401);
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );
    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: userErr } = await supabase.auth.getUser(token);
    const userId = userData?.user?.id ?? null;
    if (userErr || !userId) return json({ error: "Invalid session. Please sign in again." }, 401);

    const ip = req.headers.get("x-forwarded-for") || "unknown";
    const quota = await checkDailyAiQuota(supabase, userId, ip);
    if (!quota.allowed) return dailyLimitResponse(quota, corsHeaders);

    const parsed = requestSchema.safeParse(await req.json());
    if (!parsed.success) {
      return json({ error: parsed.error.issues[0]?.message || "Invalid input" }, 400);
    }

    await supabase.from("rate_limits").insert({
      identifier: userId,
      function_name: "parse-receipt",
      window_start: new Date().toISOString(),
    });

    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: `Read this invoice or receipt image and extract the expense details.
Return JSON matching the schema:
- vendor: merchant or business name (use "Unknown Vendor" if unreadable).
- expense_date: YYYY-MM-DD format, or empty string if not visible.
- amount: final total paid as a non-negative number (0 if unreadable).
- currency: 3-letter ISO currency code like USD, INR, EUR, GBP (default USD if unclear).
- category: pick the best fit from ${CATEGORIES.join(", ")}.
- notes: short 1-line summary of items or invoice number (empty string if none).`,
            },
            {
              type: "input_image",
              image_url: parsed.data.imageData,
              detail: "high",
            },
          ],
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "expense_extraction",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            required: ["vendor", "expense_date", "amount", "currency", "category", "notes"],
            properties: {
              vendor: { type: "string" },
              expense_date: { type: "string" },
              amount: { type: "number" },
              currency: { type: "string" },
              category: { type: "string", enum: [...CATEGORIES] },
              notes: { type: "string" },
            },
          },
        },
      },
    });

    let output = "";
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") {
        output += event.delta;
      } else if (event.type === "response.output_text.done" && !output) {
        output = event.text;
      }
    }

    const extracted = JSON.parse(output || "{}");
    const cleanDate = /^\d{4}-\d{2}-\d{2}$/.test(extracted.expense_date || "")
      ? extracted.expense_date
      : null;
    const cleanAmount = Number.isFinite(Number(extracted.amount)) && Number(extracted.amount) >= 0
      ? Math.round(Number(extracted.amount) * 100) / 100
      : 0;
    const cleanCategory = CATEGORIES.includes(extracted.category) ? extracted.category : "Other";

    return json({
      vendor: String(extracted.vendor || "Unknown Vendor").trim().slice(0, 200) || "Unknown Vendor",
      expense_date: cleanDate,
      amount: cleanAmount,
      currency: String(extracted.currency || "USD").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 10) || "USD",
      category: cleanCategory,
      notes: String(extracted.notes || "").trim().slice(0, 500) || null,
      file_name: parsed.data.fileName?.slice(0, 255) ?? null,
    });
  } catch (err) {
    if (err instanceof GatewayError) {
      console.error("parse-receipt GatewayError", { code: err.code, status: err.httpStatus, ids: err.ids });
      const status = err.httpStatus && err.httpStatus >= 400 && err.httpStatus < 500 ? err.httpStatus : 502;
      return json({ error: "AI could not read this receipt right now. Please try again." }, status);
    }
    console.error("parse-receipt error", err);
    return json({ error: "Could not process receipt." }, 500);
  }
});