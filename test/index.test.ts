import { beforeEach, expect, test } from "vitest";
import { bivrothaIdSubmodule as m, purposesGranted } from "../src/index";

const c = (...ps: number[]) => ({
  gdprApplies: true,
  vendorData: { purpose: { consents: Object.fromEntries(ps.map((p) => [p, true])) } },
});

beforeEach(() => localStorage.setItem("bv_nid", "nid-1"));

test("emits only with purposes 1 and 4", () => {
  expect(m.getId({}, c(1, 4))).toEqual({ id: "nid-1" });
  expect(m.getId({}, { gdpr: c(1, 4) })).toEqual({ id: "nid-1" });
  expect(m.getId({}, c(1))).toBeUndefined();
  expect(m.getId({}, c(4))).toBeUndefined();
});

test("fails closed without consent data; passes when GDPR does not apply", () => {
  expect(m.getId({})).toBeUndefined();
  expect(m.getId({}, { gdprApplies: true })).toBeUndefined();
  expect(m.getId({}, { gdprApplies: false })).toEqual({ id: "nid-1" });
  expect(purposesGranted(undefined, [1])).toBe(false);
});

test("custom storage key, decode", () => {
  localStorage.setItem("x", "nid-2");
  expect(m.getId({ params: { storageKey: "x" } }, c(1, 4))).toEqual({ id: "nid-2" });
  expect(m.decode("a")).toEqual({ bivrothaId: "a" });
  expect(m.decode("")).toBeUndefined();
});
