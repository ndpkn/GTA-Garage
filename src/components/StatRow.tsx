import type { SourcedField } from "../types";

type StatRowProps = {
  label: string;
  field?: SourcedField;
  text?: string | null;
  money?: boolean;
  suffix?: string;
};

export const StatRow = ({ label, field, text, money = false, suffix }: StatRowProps) => {
  const value = field?.value;
  const hasText = text != null && text !== "";
  const resolved = hasText
    ? text
    : value == null
      ? "нет в открытых источниках"
      : money
        ? `$${Number(value).toLocaleString("ru-RU")}`
        : `${value}${suffix ? ` ${suffix}` : ""}`;

  return (
    <p className="stat-row">
      <span>{label}</span>
      <strong>
        {resolved}
        {field?.uncertain && value != null && !hasText ? " · не сверено" : ""}
      </strong>
    </p>
  );
};
