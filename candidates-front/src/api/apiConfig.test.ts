import { describe, expect, it } from "vitest";
import { AxiosError, type AxiosResponse } from "axios";
import { getErrorMessage } from "./apiConfig";

const axiosErrorWith = (data: unknown) =>
  new AxiosError("Request failed", "ERR_BAD_REQUEST", undefined, undefined, {
    data,
    status: 400,
  } as AxiosResponse);

describe("getErrorMessage", () => {
  it("returns the ProblemDetails detail from the API", () => {
    const error = axiosErrorWith({ title: "Solicitud inválida", detail: "Ya estás postulado a esta oferta." });
    expect(getErrorMessage(error, "fallback")).toBe("Ya estás postulado a esta oferta.");
  });

  it("returns the fallback when the response has no detail", () => {
    expect(getErrorMessage(axiosErrorWith({ title: "Error" }), "fallback")).toBe("fallback");
  });

  it("returns the fallback for non-HTTP errors", () => {
    expect(getErrorMessage(new Error("boom"), "fallback")).toBe("fallback");
  });
});
