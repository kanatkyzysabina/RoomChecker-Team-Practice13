import { describe, expect, it } from "vitest";
import { timeInputToMinutes } from "@/lib/time";

describe("timeInputToMinutes - strict HH:mm validation (F1)", () => {
  it.each([
    ["00:00", 0],
    ["09:00", 540],
    ["10:30", 630],
    ["23:59", 1439],
  ])("accepts valid time %s", (time, expected) => {
    expect(timeInputToMinutes(time)).toBe(expected);
  });

  it.each(["10:99", "24:00", "9:00", "10:9", "12:-1", "10:30:00", "", "abc", "11:60", "12:30junk"]) (
    "rejects malformed time %s", (time) => {
      expect(Number.isNaN(timeInputToMinutes(time))).toBe(true);
    },
  );
});
