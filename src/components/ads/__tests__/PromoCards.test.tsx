import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import PromoCards from "../PromoCards";
import { setAdStatus } from "@/lib/adFree";

vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));
afterEach(() => { cleanup(); setAdStatus("pending"); });
describe("Homepage promotions", () => {
  it("shows the three existing destinations for a free visitor", () => {
    setAdStatus("ads");
    render(<PromoCards />);
    expect(screen.getAllByRole("link")).toHaveLength(3);
    expect(screen.getByRole("link", { name: /Set AV Profile/ })).toHaveAttribute("href", "https://avwebservices.online/");
  });
  it.each(["pending", "ad-free"] as const)("hides promotions for %s visitors", status => {
    setAdStatus(status);
    render(<PromoCards />);
    expect(screen.queryByRole("region", { name: "Sponsored promotions" })).not.toBeInTheDocument();
  });
});