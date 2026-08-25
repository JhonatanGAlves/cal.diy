import { describe, expect, it } from "vitest";
import { isOutsideBusinessHours } from "./isOutsideBusinessHours";

describe("isOutsideBusinessHours", () => {
  it("should return false for a weekday slot inside default business hours", () => {
    // Wednesday 2024-02-07 10:30 UTC
    expect(isOutsideBusinessHours("2024-02-07T10:30:00.000Z", "UTC")).toBe(false);
  });

  it("should return true for a weekday slot before business hours start", () => {
    // Wednesday 2024-02-07 07:00 UTC
    expect(isOutsideBusinessHours("2024-02-07T07:00:00.000Z", "UTC")).toBe(true);
  });

  it("should return true for a weekday slot at/after business hours end", () => {
    // Wednesday 2024-02-07 18:00 UTC
    expect(isOutsideBusinessHours("2024-02-07T18:00:00.000Z", "UTC")).toBe(true);
  });

  it("should return true for a slot on a weekend", () => {
    // Saturday 2024-02-10 10:30 UTC
    expect(isOutsideBusinessHours("2024-02-10T10:30:00.000Z", "UTC")).toBe(true);
  });

  it("should evaluate the slot in the given timezone, not UTC", () => {
    // 2024-02-07T01:30:00Z is outside business hours in UTC (01:30),
    // but is Wednesday 10:30 in Asia/Tokyo (+09:00), which is inside business hours
    expect(isOutsideBusinessHours("2024-02-07T01:30:00.000Z", "UTC")).toBe(true);
    expect(isOutsideBusinessHours("2024-02-07T01:30:00.000Z", "Asia/Tokyo")).toBe(false);
  });

  it("should respect a custom business hours range", () => {
    expect(isOutsideBusinessHours("2024-02-07T07:30:00.000Z", "UTC", { start: 7, end: 15 })).toBe(false);
  });
});
