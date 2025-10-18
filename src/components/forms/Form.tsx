import type { FormHTMLAttributes, PropsWithChildren } from "react";
import styles from "./forms.module.css";

type FormProps = PropsWithChildren<FormHTMLAttributes<HTMLFormElement>> & {
  noStyling?: boolean;
};

const Form = ({ children, className = "", noStyling = false, ...rest }: FormProps) => {
  if (noStyling) {
    return (
      <form className={className} {...rest}>
        {children}
      </form>
    );
  }

  const classes = [styles.form, className].filter(Boolean).join(" ");

  return (
    <form className={classes} {...rest}>
      {children}
    </form>
  );
};

export default Form;
