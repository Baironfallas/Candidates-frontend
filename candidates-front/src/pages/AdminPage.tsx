import { useState, type ReactNode } from "react";
import { useForm } from "@tanstack/react-form";
import { useAllJobOffers, useCompanies, useCreateCompany, useCreateJobOffer } from "../hooks/useAdmin";
import { useSkills } from "../hooks/useSkills";
import { useLanguage } from "../i18n/LanguageContext";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Stat } from "../components/ui/Stat";
import { Input, Select, Textarea } from "../components/ui/Field";
import { BriefcaseIcon, BuildingIcon, SparklesIcon } from "../components/ui/Icons";
import { PageHeader } from "../components/ui/PageHeader";
import { SkillChip } from "../components/ui/SkillChip";
import { Skeleton } from "../components/ui/Skeleton";

const isUrl = (value: string) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

type Tab = "companies" | "offers";

export default function AdminPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<Tab>("companies");
  const { data: companies } = useCompanies();
  const { data: offers } = useAllJobOffers();
  const { data: skills } = useSkills();

  const tabs: { id: Tab; label: string; icon: ReactNode; count?: number }[] = [
    { id: "companies", label: t.companiesTitle, icon: <BuildingIcon />, count: companies?.length },
    { id: "offers", label: t.jobOffersTitle, icon: <BriefcaseIcon />, count: offers?.length },
  ];

  return (
    <>
      <PageHeader title={t.adminTitle} subtitle={t.adminSubtitle} />

      <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-4">
        <Stat icon={<BuildingIcon />} label={t.companiesTitle} value={companies?.length} />
        <Stat icon={<BriefcaseIcon />} label={t.jobOffersTitle} value={offers?.length} />
        <Stat icon={<SparklesIcon />} label={t.skillsLabel} value={skills?.length} />
      </div>

      <div role="tablist" className="mb-6 flex gap-1 overflow-x-auto overflow-y-hidden border-b border-slate-200 dark:border-slate-800">
        {tabs.map((item) => {
          const isActive = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setTab(item.id)}
              className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? "border-pink-600 text-pink-600 dark:border-pink-400 dark:text-pink-400"
                  : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              {item.icon}
              {item.label}
              {item.count !== undefined && (
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="grid items-start gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">{tab === "companies" ? <CompanyTable /> : <JobOfferTable />}</div>
        <div className="lg:sticky lg:top-6">{tab === "companies" ? <CompanyForm /> : <JobOfferForm />}</div>
      </div>
    </>
  );
}

const th = "px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400";
const td = "px-5 py-4 align-top";

function TableCard({ head, children }: { head: { label: string; className?: string }[]; children: ReactNode }) {
  return (
    <Card className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50">
          <tr>
            {head.map(({ label, className = "" }) => (
              <th key={label} className={`${th} ${className}`}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">{children}</tbody>
      </table>
    </Card>
  );
}

function SectionTitle({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
      <span className="text-pink-600 dark:text-pink-400">{icon}</span>
      {title}
    </h2>
  );
}

function CompanyForm() {
  const { t } = useLanguage();
  const createCompany = useCreateCompany();

  const form = useForm({
    defaultValues: { name: "", website: "", email: "" },
    onSubmit: async ({ value, formApi }) => {
      await createCompany.mutateAsync(value);
      formApi.reset();
    },
  });

  return (
    <Card className="p-6">
      <SectionTitle icon={<BuildingIcon />} title={t.newCompany} />
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit().catch(() => {});
        }}
        className="space-y-4"
      >
        <form.Field
          name="name"
          validators={{ onChange: ({ value }) => (value.trim() ? undefined : t.fieldRequired) }}
        >
          {(field) => (
            <Input
              label={t.companyName}
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              errors={field.state.meta.errors}
            />
          )}
        </form.Field>

        <form.Field
          name="website"
          validators={{ onChange: ({ value }) => (isUrl(value) ? undefined : t.invalidUrl) }}
        >
          {(field) => (
            <Input
              label={t.website}
              type="url"
              placeholder="https://"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              errors={field.state.meta.errors}
            />
          )}
        </form.Field>

        <form.Field
          name="email"
          validators={{
            onChange: ({ value }) =>
              /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : t.invalidEmail,
          }}
        >
          {(field) => (
            <Input
              label={t.companyEmail}
              type="email"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              errors={field.state.meta.errors}
            />
          )}
        </form.Field>

        <Button type="submit" disabled={createCompany.isPending} className="w-full">
          {createCompany.isPending ? t.saving : t.createCompany}
        </Button>
      </form>
    </Card>
  );
}

function JobOfferForm() {
  const { t } = useLanguage();
  const createJobOffer = useCreateJobOffer();
  const { data: companies = [] } = useCompanies();
  const { data: skills = [] } = useSkills();

  const form = useForm({
    defaultValues: { companyId: 0, position: "", description: "", skillIds: [] as number[] },
    onSubmit: async ({ value, formApi }) => {
      await createJobOffer.mutateAsync(value);
      formApi.reset();
    },
  });

  return (
    <Card className="p-6">
      <SectionTitle icon={<BriefcaseIcon />} title={t.newJobOffer} />
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit().catch(() => {});
        }}
        className="space-y-4"
      >
        <form.Field
          name="companyId"
          validators={{ onChange: ({ value }) => (value > 0 ? undefined : t.companyRequired) }}
        >
          {(field) => (
            <Select
              label={t.companyColumn}
              value={field.state.value}
              onChange={(e) => field.handleChange(Number(e.target.value))}
              onBlur={field.handleBlur}
              errors={field.state.meta.errors}
            >
              <option value={0}>{t.selectCompany}</option>
              {companies.map((company) => (
                <option key={company.companyId} value={company.companyId}>
                  {company.name}
                </option>
              ))}
            </Select>
          )}
        </form.Field>

        <form.Field
          name="position"
          validators={{ onChange: ({ value }) => (value.trim() ? undefined : t.fieldRequired) }}
        >
          {(field) => (
            <Input
              label={t.positionLabel}
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              errors={field.state.meta.errors}
            />
          )}
        </form.Field>

        <form.Field
          name="description"
          validators={{ onChange: ({ value }) => (value.trim() ? undefined : t.fieldRequired) }}
        >
          {(field) => (
            <Textarea
              label={t.descriptionLabel}
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              errors={field.state.meta.errors}
            />
          )}
        </form.Field>

        <form.Field name="skillIds">
          {(field) => (
            <fieldset>
              <legend className="mb-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                {t.skillsLabel}
              </legend>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => {
                  const isActive = field.state.value.includes(skill.skillId);
                  return (
                    <button
                      key={skill.skillId}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        field.handleChange(
                          isActive
                            ? field.state.value.filter((id) => id !== skill.skillId)
                            : [...field.state.value, skill.skillId]
                        )
                      }
                      className={`rounded-full border px-3 py-1 text-sm transition ${
                        isActive
                          ? "border-transparent bg-gradient-to-r from-orange-500 to-pink-600 text-white"
                          : "border-slate-300 text-slate-700 hover:border-pink-400 dark:border-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}
        </form.Field>

        <Button type="submit" disabled={createJobOffer.isPending} className="w-full">
          {createJobOffer.isPending ? t.saving : t.createJobOffer}
        </Button>
      </form>
    </Card>
  );
}

function CompanyTable() {
  const { t } = useLanguage();
  const { data, isLoading } = useCompanies();
  const { data: offers = [] } = useAllJobOffers();

  if (isLoading) return <Skeleton className="h-64 rounded-2xl" />;
  if (!data?.length) return <Card className="p-6 text-sm text-slate-500">{t.companiesEmpty}</Card>;

  return (
    <TableCard
      head={[
        { label: t.companyColumn },
        { label: t.website, className: "hidden sm:table-cell" },
        { label: t.jobOffersTitle },
      ]}
    >
      {data.map((company) => (
        <tr key={company.companyId} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40">
          <td className={td}>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-pink-600 font-bold text-white">
                {company.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="font-semibold">{company.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{company.email}</p>
              </div>
            </div>
          </td>
          <td className={`${td} hidden sm:table-cell`}>
            <a
              href={company.website}
              target="_blank"
              rel="noreferrer"
              className="text-pink-600 hover:underline dark:text-pink-400"
            >
              {company.website.replace(/^https?:\/\//, "")}
            </a>
          </td>
          <td className={td}>
            {/* ponytail: offers only carry the company name, so they are matched by name */}
            {offers.filter((offer) => offer.companyName === company.name).length}
          </td>
        </tr>
      ))}
    </TableCard>
  );
}

function JobOfferTable() {
  const { t } = useLanguage();
  const { data, isLoading } = useAllJobOffers();

  if (isLoading) return <Skeleton className="h-64 rounded-2xl" />;
  if (!data?.length) return <Card className="p-6 text-sm text-slate-500">{t.jobOffersEmpty}</Card>;

  return (
    <TableCard
      head={[{ label: t.positionLabel }, { label: t.skillsLabel, className: "hidden sm:table-cell" }]}
    >
      {data.map((offer) => (
        <tr key={offer.jobOfferId} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40">
          <td className={td}>
            <p className="font-semibold">{offer.position}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{offer.companyName}</p>
            <p className="mt-1 line-clamp-2 max-w-md text-slate-600 dark:text-slate-300">{offer.description}</p>
            <div className="mt-2 flex flex-wrap gap-1.5 sm:hidden">
              {offer.skills.map((skill) => (
                <SkillChip key={skill} name={skill} />
              ))}
            </div>
          </td>
          <td className={`${td} hidden sm:table-cell`}>
            <div className="flex flex-wrap gap-1.5">
              {offer.skills.map((skill) => (
                <SkillChip key={skill} name={skill} />
              ))}
            </div>
          </td>
        </tr>
      ))}
    </TableCard>
  );
}
