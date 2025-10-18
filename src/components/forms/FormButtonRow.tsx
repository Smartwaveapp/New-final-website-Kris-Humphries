import type { PropsWithChildren } from "react";
import styles from "./forms.module.css";

type FormButtonRowProps = PropsWithChildren<{ className?: string }>;

const FormButtonRow = ({ children, className = "" }: FormButtonRowProps) => {
  const classes = [styles.buttonRow, className].filter(Boolean).join(" ");
  return <div className={classes}>{children}</div>;
};

export default FormButtonRow;
