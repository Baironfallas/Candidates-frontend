import { describe, expect, it } from "vitest";
import { translations } from "./translations";

describe("translations", () => {
  it.each(Object.entries(translations))("has no empty texts in %s", (_, texts) => {
    for (const [key, value] of Object.entries(texts)) {
      expect(value.trim(), key).not.toBe("");
    }
  });
});
