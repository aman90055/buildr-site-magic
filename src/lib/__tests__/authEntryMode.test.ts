import { describe, expect, it } from "vitest";
import { getAuthEntryMode } from "../authEntryMode";

describe("auth entry mode", () => {
  it("opens registration for the Get Started destination", () => {
    expect(getAuthEntryMode(new URLSearchParams("mode=signup").get("mode"))).toBe("signup");
  });
  it("keeps normal Sign In and unknown modes on login", () => {
    expect(getAuthEntryMode(null)).toBe("login");
    expect(getAuthEntryMode("unknown")).toBe("login");
  });
});