import type { ReactNode } from "react";
import styles from "./forms.module.css";

type FormSuccessMessageProps = {
  title: string;
  description?: ReactNode;
};

const FormSuccessMessage = ({ title, description }: FormSuccessMessageProps) => (
  <div className={styles.successMessage} role="status" aria-live="polite">
    <strong>{title}</strong>
    {description && <span>{description}</span>}
  </div>
);

export default FormSuccessMessage;
