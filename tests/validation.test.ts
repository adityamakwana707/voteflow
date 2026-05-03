import { describe, it, expect } from "vitest";
import { validateAndSanitize, sanitizeInput } from "@/lib/validation";

describe("Validation Library", () => {
  it("should sanitize HTML tags", () => {
    const input = "What is <script>alert('xss')</script>voting?";
    const result = sanitizeInput(input);
    expect(result).not.toContain("<");
    expect(result).not.toContain(">");
  });

  it("should remove special characters", () => {
    const input = "What@#$%is voting!!!";
    const result = sanitizeInput(input);
    expect(result).not.toContain("@");
    expect(result).not.toContain("#");
    expect(result).not.toContain("$");
  });

  it("should preserve alphanumeric characters and common punctuation", () => {
    const input = "What is voting?";
    const result = sanitizeInput(input);
    expect(result).toContain("What");
    expect(result).toContain("is");
    expect(result).toContain("voting");
    expect(result).toContain("?");
  });

  it("should validate and sanitize proper input", () => {
    const input = "What is voting?";
    const result = validateAndSanitize(input);
    expect(result).toBeDefined();
    expect(result.length).toBeGreaterThan(0);
  });

  it("should throw error for empty input", () => {
    expect(() => validateAndSanitize("")).toThrow();
  });

  it("should throw error for input too short", () => {
    expect(() => validateAndSanitize("ab")).toThrow();
  });

  it("should throw error for input too long", () => {
    const longInput = "a".repeat(501);
    expect(() => validateAndSanitize(longInput)).toThrow();
  });

  it("should trim whitespace", () => {
    const input = "  What is voting?  ";
    const result = sanitizeInput(input);
    expect(result).toBe("What is voting");
  });
});
