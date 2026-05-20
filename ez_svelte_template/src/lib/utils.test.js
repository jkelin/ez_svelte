import { describe, expect, test } from "vitest";

import { cn } from "./utils.js";

describe("cn", () => {
  test("combines truthy classes", () => {
    const isHidden = "visible" === "hidden";

    expect(cn("text-sm", isHidden && "hidden", ["font-medium"])).toBe(
      "text-sm font-medium",
    );
  });

  test("resolves conflicting Tailwind utilities", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });
});
