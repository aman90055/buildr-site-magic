import { describe, expect, it } from "vitest";
import { AV_WEBSERVICES_URL } from "./externalLinks";

describe("AV Web Services destination", () => {
  it("points founder project links to the requested website", () => {
    expect(AV_WEBSERVICES_URL).toBe("https://avwebservices.online/");
  });
});