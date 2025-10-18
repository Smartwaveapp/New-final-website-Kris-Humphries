import type { PropsWithChildren, ReactNode } from "react";
import styles from "./forms.module.css";

type FormFieldProps = PropsWithChildren<{
  label: ReactNode;
  htmlFor: string;
  required?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  optionalLabel?: string;
}>;

const FormField = ({
  label,
  htmlFor,
  required,
  hint,
  error,
  optionalLabel = "Optional",
  children,
}: FormFieldProps) => {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={htmlFor}>
        <span>{label}</span>
        {!required && <span className={styles.optional}>{optionalLabel}</span>}
      </label>
      {children}
      {hint && !error && <p className={styles.hint}>{hint}</p>}
      {error && <p className={styles.errorMessage}>{error}</p>}
    </div>
  );
};

export default FormField;
