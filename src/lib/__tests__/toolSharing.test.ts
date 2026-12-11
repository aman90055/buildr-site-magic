import { describe, expect, it } from "vitest";
import { getAllTools } from "@/lib/toolRegistry";
import { getToolShareData, getToolShareLinks } from "@/lib/toolSharing";

describe("tool sharing", () => {
  it("shares every registered tool using its public route", () => {
    for (const tool of getAllTools()) {
      expect(getToolShareData(tool.slug)).toEqual({
        title: `${tool.name} | Docunova`,
        url: `https://docunova.online${tool.slug}`,
      });
    }
  });

  it("does not offer tool sharing for account or home pages", () => {
    expect(getToolShareData("/dashboard")).toBeNull();
    expect(getToolShareData("/")).toBeNull();
  });

  it("encodes the tool title and canonical URL in the WhatsApp message", () => {
    const links = getToolShareLinks({ title: "Merge PDF | Docunova", url: "https://docunova.online/merge" });
    expect(new URL(links.whatsapp).searchParams.get("text")).toBe("Merge PDF | Docunova https://docunova.online/merge");
    expect(new URL(links.facebook).searchParams.get("u")).toBe("https://docunova.online/merge");
  });
});