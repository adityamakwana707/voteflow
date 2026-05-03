import { z } from "zod";

export const askQuestionSchema = z.object({
  question: z
    .string()
    .min(3, "Question must be at least 3 characters")
    .max(500, "Question must be less than 500 characters")
    .trim(),
});

export type AskQuestionInput = z.infer<typeof askQuestionSchema>;

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const sanitizeInput = (input: string): string => {
  const withoutTags = input.replace(/<[^>]*>/g, "");
  const collapsed = withoutTags.replace(/\s+/g, " ").trim();
  const removedControls = collapsed.replace(/[\x00-\x1F\x7F]/g, "");
  const limited = removedControls.slice(0, 500);
  const escaped = escapeHtml(limited);
  return escaped;
};

export const validateAndSanitize = (input: string): string => {
  const parsed = askQuestionSchema.safeParse({ question: input });
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => i.message).join("; ");
    throw new Error(`Invalid input: ${issues}`);
  }

  return sanitizeInput(parsed.data.question);
};
