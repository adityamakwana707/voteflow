import { describe, it, expect } from "vitest";
import {
  getModuleById,
  getNextModule,
  getPreviousModule,
  getModuleIndex,
} from "@/lib/modules";

describe("Modules Library", () => {
  it("should return module by id", () => {
    const module = getModuleById("voting");
    expect(module).toBeDefined();
    expect(module?.id).toBe("voting");
    expect(module?.title).toBe("The Voting Process");
  });

  it("should return undefined for non-existent module", () => {
    const module = getModuleById("non-existent");
    expect(module).toBeUndefined();
  });

  it("should get next module", () => {
    const next = getNextModule("intro");
    expect(next).toBeDefined();
    expect(next?.id).toBe("eligibility");
  });

  it("should return undefined for last module next", () => {
    const next = getNextModule("transparency");
    expect(next).toBeUndefined();
  });

  it("should get previous module", () => {
    const prev = getPreviousModule("eligibility");
    expect(prev).toBeDefined();
    expect(prev?.id).toBe("intro");
  });

  it("should return undefined for first module previous", () => {
    const prev = getPreviousModule("intro");
    expect(prev).toBeUndefined();
  });

  it("should calculate correct module index", () => {
    const index = getModuleIndex("voting");
    expect(index).toBe(3);
  });

  it("module should have required properties", () => {
    const module = getModuleById("voting");
    expect(module).toHaveProperty("id");
    expect(module).toHaveProperty("title");
    expect(module).toHaveProperty("description");
    expect(module).toHaveProperty("steps");
    expect(module).toHaveProperty("systemFlow");
    expect(module).toHaveProperty("safety");
    expect(module).toHaveProperty("doubts");
  });

  it("module doubts should have question and answer", () => {
    const module = getModuleById("voting");
    if (module?.doubts) {
      module.doubts.forEach((doubt) => {
        expect(doubt).toHaveProperty("question");
        expect(doubt).toHaveProperty("answer");
        expect(doubt.question).toBeTruthy();
        expect(doubt.answer).toBeTruthy();
      });
    }
  });

  it("all steps should be non-empty", () => {
    const module = getModuleById("voting");
    expect(module?.steps.length).toBeGreaterThan(0);
    module?.steps.forEach((step) => {
      expect(step).toBeTruthy();
    });
  });
});
