import { describe, it, expect } from "vitest";
import { getTimelineNode, getTimelineByOrder, timeline } from "@/lib/timeline";

describe("Timeline Library", () => {
  it("should return timeline node by id", () => {
    const node = getTimelineNode("votingday");
    expect(node).toBeDefined();
    expect(node?.id).toBe("votingday");
  });

  it("should return undefined for non-existent timeline node", () => {
    const node = getTimelineNode("non-existent");
    expect(node).toBeUndefined();
  });

  it("should get timeline in order", () => {
    const ordered = getTimelineByOrder();
    expect(ordered.length).toBe(timeline.length);

    for (let i = 1; i < ordered.length; i++) {
      expect(ordered[i].order).toBeGreaterThanOrEqual(ordered[i - 1].order);
    }
  });

  it("timeline node should have required properties", () => {
    const node = getTimelineNode("votingday");
    expect(node).toHaveProperty("id");
    expect(node).toHaveProperty("title");
    expect(node).toHaveProperty("userView");
    expect(node).toHaveProperty("systemView");
    expect(node).toHaveProperty("importance");
    expect(node).toHaveProperty("order");
  });

  it("importance should be one of high, medium, low", () => {
    const ordered = getTimelineByOrder();
    ordered.forEach((node) => {
      expect(["high", "medium", "low"]).toContain(node.importance);
    });
  });

  it("should have at least one high importance node", () => {
    const ordered = getTimelineByOrder();
    const hasHigh = ordered.some((n) => n.importance === "high");
    expect(hasHigh).toBe(true);
  });
});
