import { afterEach, describe, expect, it } from "vitest";
import { getCurrentUser } from "./authService";

const base64Url = (value: object) =>
  btoa(JSON.stringify(value)).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

const fakeToken = (payload: object) =>
  `${base64Url({ alg: "HS256", typ: "JWT" })}.${base64Url(payload)}.signature`;

const nowInSeconds = () => Math.floor(Date.now() / 1000);

const claims = { name: "Ana", surname: "Perez", email: "ana@example.com", role: "Candidates" };

describe("getCurrentUser", () => {
  afterEach(() => localStorage.clear());

  it("returns null when there is no token", () => {
    expect(getCurrentUser()).toBeNull();
  });

  it("returns the user claims from a valid token", () => {
    localStorage.setItem("token", fakeToken({ ...claims, exp: nowInSeconds() + 3600 }));

    expect(getCurrentUser()).toEqual({
      name: "Ana",
      surname: "Perez",
      email: "ana@example.com",
      isAdmin: false,
    });
  });

  it("detects the Admin role", () => {
    localStorage.setItem("token", fakeToken({ ...claims, role: "Admin", exp: nowInSeconds() + 3600 }));

    expect(getCurrentUser()?.isAdmin).toBe(true);
  });

  it("returns null when the token is expired", () => {
    localStorage.setItem("token", fakeToken({ ...claims, exp: nowInSeconds() - 60 }));

    expect(getCurrentUser()).toBeNull();
  });

  it("returns null when the token is malformed", () => {
    localStorage.setItem("token", "not-a-jwt");

    expect(getCurrentUser()).toBeNull();
  });
});
