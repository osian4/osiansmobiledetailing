import { describe, it, expect } from "vitest";
import { estimate, formatPounds } from "./pricing";

describe("price estimator", () => {
  it("Signature Detail + Paint Decontamination + Engine Bay Refresh = £260", () => {
    const r = estimate("Signature Detail", ["Paint Decontamination", "Engine Bay Refresh"]);
    expect(formatPounds(r.total)).toBe("£260");
    expect(r.lines).toHaveLength(3);
  });
  it("Interior Detail with all add-ons = £240", () => {
    expect(formatPounds(estimate("Interior Detail", ["Paint Decontamination", "Deep Interior Extraction", "Engine Bay Refresh"]).total)).toBe("£240");
  });
  it("Exterior Detail alone = £80", () => {
    expect(formatPounds(estimate("Exterior Detail", []).total)).toBe("£80");
  });
  it("nothing selected = £0", () => {
    expect(formatPounds(estimate("", []).total)).toBe("£0");
  });
  it("prices with pence still show two decimals", () => {
    expect(formatPounds(12050)).toBe("£120.50");
  });
});
