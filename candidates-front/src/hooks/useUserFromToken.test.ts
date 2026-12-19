import { afterEach, describe, expect, it } from "vitest";
import { renderHook } from "@testing-library/react";
import { useUserFromToken } from "./useUserFromToken";

const base64Url = (value: object) =>
  btoa(JSON.stringify(value)).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

const fakeToken = (payload: object) =>
  `${base64Url({ alg: "HS256", typ: "JWT" })}.${base64Url(payload)}.signature`;

const nowInSeconds = () => Math.floor(Date.now() / 1000);

describe("useUserFromToken", () => {
  afterEach(() => localStorage.clear());

  it("returns null when there is no token", () => {
    const { result } = renderHook(() => useUserFromToken());
    expect(result.current).toBeNull();
  });

  it("returns the user claims from a valid token", () => {
    localStorage.setItem(
      "token",
      fakeToken({ name: "Ana", surname: "Pérez", email: "ana@example.com", exp: nowInSeconds() + 3600 })
    );

    const { result } = renderHook(() => useUserFromToken());

    expect(result.current).toEqual({ name: "Ana", surname: "Pérez", email: "ana@example.com" });
  });

  it("returns null when the token is expired", () => {
    localStorage.setItem(
      "token",
      fakeToken({ name: "Ana", surname: "Pérez", email: "ana@example.com", exp: nowInSeconds() - 60 })
    );

    const { result } = renderHook(() => useUserFromToken());

    expect(result.current).toBeNull();
  });

  it("returns null when the token is malformed", () => {
    localStorage.setItem("token", "not-a-jwt");

    const { result } = renderHook(() => useUserFromToken());

    expect(result.current).toBeNull();
  });
});
