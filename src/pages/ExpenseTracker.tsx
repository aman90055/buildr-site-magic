import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Download, FileText, Loader2, Receipt, Trash2, Upload } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { openPDFDocument } from "@/lib/lazyLoaders";
import { toast } from "sonner";

interface Expense {
  id: string;
  vendor: string;
  expense_date: string | null;
  amount: number;
  currency: string;
  category: string;
  notes: string | null;
  file_name: string | null;
}

const CATEGORIES = [
  "All", "Software & SaaS", "Office Supplies", "Travel", "Meals & Dining",
  "Utilities", "Marketing", "Professional Services", "Equipment", "Other",
];

async function fileToJpegDataUrl(file: File): Promise<string> {
  if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
    const pdf = await openPDFDocument(file);
    const page = await pdf.getPage(1);
    const vp = page.getViewport({ scale: 1.5 });
    const canvas = document.createElement("canvas");
    canvas.width = vp.width;
    canvas.height = vp.height;
    await page.render({ canvasContext: canvas.getContext("2d")!, canvas, viewport: vp }).promise;
    return canvas.toDataURL("image/jpeg", 0.85);
  }
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const maxDim = 1800;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Could not read image")); };
    img.src = url;
  });
}

const csvEscape = (v: string | number | null | undefined) => {
  const s = String(v ?? "");
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const ExpenseTracker = () => {
  const { user, loading: authLoading } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [category, setCategory] = useState("All");
  const [busy, setBusy] = useState(false);
  const [statusText, setStatusText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    if (!user) return setExpenses([]);
    const { data, error } = await supabase
      .from("expenses")
      .select("id,vendor,expense_date,amount,currency,category,notes,file_name")
      .order("expense_date", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false });
    if (error) return toast.error("Could not load expenses");
    setExpenses((data as Expense[]) ?? []);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList?.length || !user) return;
    const files = Array.from(fileList);
    setBusy(true);
    let added = 0;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file) continue;
      setStatusText(`Reading ${i + 1} of ${files.length}: ${file.name}`);
      try {
        const imageData = await fileToJpegDataUrl(file);
        const { data, error } = await supabase.functions.invoke("parse-receipt", {
          body: { imageData, fileName: file.name },
        });
        if (error || data?.error) throw new Error(data?.error || error?.message || "Extraction failed");
        const { error: insertErr } = await supabase.from("expenses").insert({
          user_id: user.id,
          vendor: data.vendor,
          expense_date: data.expense_date,
          amount: data.amount,
          currency: data.currency,
          category: data.category,
          notes: data.notes,
          file_name: file.name.slice(0, 255),
        });
        if (insertErr) throw insertErr;
        added++;
      } catch (err) {
        toast.error(`${file.name}: ${err instanceof Error ? err.message : "Could not read receipt"}`);
      }
    }
    setBusy(false);
    setStatusText("");
    if (inputRef.current) inputRef.current.value = "";
    if (added > 0) {
      toast.success(`Added ${added} expense${added > 1 ? "s" : ""}`);
      load();
    }
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from("expenses").delete().eq("id", id);
    if (error) return toast.error("Could not delete expense");
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const visible = useMemo(
    () => (category === "All" ? expenses : expenses.filter((e) => e.category === category)),
    [expenses, category],
  );

  const totals = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of visible) map.set(e.currency, (map.get(e.currency) ?? 0) + Number(e.amount));
    return Array.from(map.entries()).map(([cur, sum]) => `${cur} ${sum.toFixed(2)}`).join(" · ");
  }, [visible]);

  const exportCsv = () => {
    if (!visible.length) return toast.error("No expenses to export");
    const header = ["Date", "Vendor", "Category", "Amount", "Currency", "Notes", "File"];
    const rows = visible.map((e) =>
      [e.expense_date ?? "", e.vendor, e.category, Number(e.amount).toFixed(2), e.currency, e.notes ?? "", e.file_name ?? ""]
        .map(csvEscape).join(","),
    );
    const blob = new Blob([[header.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `expenses-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 pt-28 pb-16 max-w-5xl space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground flex items-center gap-3">
            <Receipt className="h-8 w-8 text-primary" /> Invoice &amp; Receipt Expense Tracker
          </h1>
          <p className="text-muted-foreground">Upload invoices or receipts (JPG, PNG, WebP, or PDF). AI reads each document, categorizes it, and adds it to your exportable expenses table.</p>
        </div>

        {!authLoading && !user ? (
          <div className="glass-card rounded-2xl border border-border p-8 text-center space-y-4">
            <p className="text-foreground font-medium">Sign in to scan receipts and save your expenses table.</p>
            <Button asChild><Link to="/auth?next=/expenses">Sign in to continue</Link></Button>
          </div>
        ) : (
          <>
            <div
              onClick={() => !busy && inputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); if (!busy) handleFiles(e.dataTransfer.files); }}
              className="glass-card rounded-2xl border-2 border-dashed border-border hover:border-primary/60 transition-colors p-8 text-center cursor-pointer space-y-3"
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                multiple
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
              {busy ? <Loader2 className="h-9 w-9 mx-auto text-primary animate-spin" /> : <Upload className="h-9 w-9 mx-auto text-primary" />}
              <p className="font-medium text-foreground">{busy ? statusText : "Drop invoices or receipts here, or click to upload"}</p>
              <p className="text-xs text-muted-foreground">Supports multiple JPG, PNG, WebP images and PDF files</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground"
                >
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <span className="text-sm text-muted-foreground">
                  {visible.length} item{visible.length === 1 ? "" : "s"}{totals ? ` · Total: ${totals}` : ""}
                </span>
              </div>
              <Button variant="outline" onClick={exportCsv} disabled={!visible.length}>
                <Download className="h-4 w-4 mr-2" /> Export CSV
              </Button>
            </div>

            <div className="glass-card rounded-2xl border border-border overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="border-b border-border bg-muted/40 text-muted-foreground">
                  <tr>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Vendor</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                    <th className="py-3 px-4">Notes</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {visible.length === 0 ? (
                    <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">No expenses yet. Upload an invoice or receipt above to get started.</td></tr>
                  ) : visible.map((e) => (
                    <tr key={e.id} className="hover:bg-muted/20">
                      <td className="py-3 px-4 whitespace-nowrap text-muted-foreground">{e.expense_date || "—"}</td>
                      <td className="py-3 px-4 font-medium text-foreground">
                        <div>{e.vendor}</div>
                        {e.file_name && <div className="text-xs text-muted-foreground flex items-center gap-1"><FileText className="h-3 w-3" />{e.file_name}</div>}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap"><span className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-xs font-medium">{e.category}</span></td>
                      <td className="py-3 px-4 whitespace-nowrap text-right font-medium text-foreground">{e.currency} {Number(e.amount).toFixed(2)}</td>
                      <td className="py-3 px-4 text-muted-foreground max-w-xs truncate">{e.notes || "—"}</td>
                      <td className="py-3 px-4 text-right">
                        <button onClick={() => remove(e.id)} aria-label={`Delete ${e.vendor}`} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ExpenseTracker;