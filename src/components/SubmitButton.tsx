import { useFormStatus } from "react-dom";

type SubmitButtonProps = {
  children: string;
};

export const SubmitButton = ({ children }: SubmitButtonProps) => {
  const { pending } = useFormStatus();
  return (
    <button className="primary-btn" type="submit" disabled={pending}>
      {children}
    </button>
  );
};
