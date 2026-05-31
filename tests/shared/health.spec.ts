import { describe, expect, it } from "vitest";
import { healthCheck } from "../../src/shared/health";

describe("healthCheck", () => {
  it("should return ok status and timestamp", () => {
    const result = healthCheck();
    expect(result.status).toBe("ok");
    expect(result.timestamp).toBeInstanceOf(Date);
  });
});
