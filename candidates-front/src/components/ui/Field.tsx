import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { fieldClass } from "./styles";

type WrapperProps = {
  label: string;
  errors?: unknown[];
  children: (id: string) => ReactNode;
};

function FieldWrapper({ label, errors = [], children }: WrapperProps) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      {children(id)}
      {errors.length > 0 && (
        <p className="text-xs text-red-600 dark:text-red-400">{errors.join(", ")}</p>
      )}
    </div>
  );
}

type Common = { label: string; errors?: unknown[] };

export function Input({ label, errors, ...props }: Common & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldWrapper label={label} errors={errors}>
      {(id) => <input id={id} className={fieldClass} aria-invalid={!!errors?.length} {...props} />}
    </FieldWrapper>
  );
}

export function Textarea({ label, errors, ...props }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldWrapper label={label} errors={errors}>
      {(id) => <textarea id={id} rows={3} className={fieldClass} aria-invalid={!!errors?.length} {...props} />}
    </FieldWrapper>
  );
}

export function Select({ label, errors, ...props }: Common & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FieldWrapper label={label} errors={errors}>
      {(id) => <select id={id} className={fieldClass} aria-invalid={!!errors?.length} {...props} />}
    </FieldWrapper>
  );
}
