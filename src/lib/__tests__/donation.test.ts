import { describe, expect, it } from "vitest";
import { DONATION_UPI_ID, DONATION_UPI_LINK, DONATION_OPTIONS } from "../donation";

describe("Donation UPI recipient", () => {
  it("uses the owner's UPI ID Docu2026@nyes", () => {
    expect(DONATION_UPI_ID).toBe("Docu2026@nyes");
    expect(new URL(DONATION_UPI_LINK).searchParams.get("pa")).toBe("Docu2026@nyes");
  });
  it("allows the donor to choose the amount", () => {
    expect(new URL(DONATION_UPI_LINK).searchParams.has("am")).toBe(false);
  });
  it("offers both owner-approved donation IDs", () => {
    expect(DONATION_OPTIONS.map((option) => option.id)).toEqual(["Docu2026@nyes", "7905970907@ybl"]);
  });
  it("keeps each donation link matched to its displayed recipient", () => {
    for (const option of DONATION_OPTIONS) {
      expect(new URL(option.link).searchParams.get("pa")).toBe(option.id);
      expect(new URL(option.link).searchParams.has("am")).toBe(false);
    }
  });
});
