import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { JobCard } from "./JobCard";
import type { JobOffer } from "../../types/jobOffer";

const offer: JobOffer = {
  jobOfferId: 1,
  position: "Junior .NET Developer",
  description: "APIs REST con ASP.NET Core",
  companyName: "TechNova Solutions",
  skills: ["C#", "SQL"],
};

describe("JobCard", () => {
  it("shows the offer details and its skills", () => {
    render(<JobCard offer={offer} onApply={() => {}} />);

    expect(screen.getByText("TechNova Solutions")).toBeTruthy();
    expect(screen.getByText("Junior .NET Developer")).toBeTruthy();
    expect(screen.getByText("C#")).toBeTruthy();
    expect(screen.getByText("SQL")).toBeTruthy();
  });

  it("calls onApply when the apply button is clicked", () => {
    const onApply = vi.fn();
    render(<JobCard offer={offer} onApply={onApply} />);

    fireEvent.click(screen.getByRole("button", { name: "Aplicar" }));

    expect(onApply).toHaveBeenCalledOnce();
  });

  it("disables the button while applying", () => {
    render(<JobCard offer={offer} onApply={() => {}} isApplying />);

    const button = screen.getByRole("button", { name: "Aplicando..." }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
  });

  it("shows the applied state instead of the apply button", () => {
    render(<JobCard offer={offer} onApply={() => {}} isApplied />);

    expect(screen.getByText("Postulado")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Aplicar" })).toBeNull();
  });
});
