import type { ReactNode } from "react";

type FieldProps = {
  label: string;
  children: ReactNode;
};

export const Field = ({ label, children }: FieldProps) => {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
};
