import { useState } from "react";
import { Field } from "./Field";

type PasswordFieldProps = {
  label: string;
  name: string;
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  minLength?: number;
  required?: boolean;
};

const EyeIcon = ({ off }: { off: boolean }) => {
  if (off) {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          fill="currentColor"
          d="M2.1 3.5 3.5 2.1 21.9 20.5 20.5 21.9 17.1 18.5A11.7 11.7 0 0 1 12 19.5C7 19.5 2.7 16.4 1 12a12.4 12.4 0 0 1 4.2-5.3L2.1 3.5zM12 6.5c5 0 9.3 3.1 11 7.5a12.7 12.7 0 0 1-3.2 4.4l-1.5-1.5A10.6 10.6 0 0 0 21.2 12C19.6 8.4 16 6.5 12 6.5c-.7 0-1.4.1-2 .2L8.4 5.1A11.6 11.6 0 0 1 12 6.5zm-1.1 4.2 3.4 3.4A3 3 0 0 1 10.9 10.7zM12 8.5A3.5 3.5 0 0 0 8.5 12c0 .3 0 .6.1.9L6.4 10.7A5.5 5.5 0 0 1 12 8.5z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 5c5 0 9.3 3.1 11 7.5C21.3 16.9 17 20 12 20S2.7 16.9 1 12.5C2.7 8.1 7 5 12 5zm0 2C8.1 7 4.7 9.3 3.2 12.5 4.7 15.7 8.1 18 12 18s7.3-2.3 8.8-5.5C19.3 9.3 15.9 7 12 7zm0 2.5A3.5 3.5 0 1 1 8.5 13 3.5 3.5 0 0 1 12 9.5zm0 2A1.5 1.5 0 1 0 13.5 13 1.5 1.5 0 0 0 12 11.5z"
      />
    </svg>
  );
};

export const PasswordField = ({
  label,
  name,
  autoComplete,
  value,
  onChange,
  minLength,
  required,
}: PasswordFieldProps) => {
  const [visible, setVisible] = useState(false);

  return (
    <Field label={label}>
      <span className="password-field">
        <input
          name={name}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          minLength={minLength}
          required={required}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <button
          className="icon-btn password-toggle"
          type="button"
          aria-label={visible ? "Скрыть пароль" : "Показать пароль"}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          <EyeIcon off={visible} />
        </button>
      </span>
    </Field>
  );
};
