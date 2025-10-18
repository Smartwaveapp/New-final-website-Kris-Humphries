import { forwardRef, type SelectHTMLAttributes } from "react";
import styles from "./forms.module.css";

type SelectInputProps = SelectHTMLAttributes<HTMLSelectElement> & {
  hasError?: boolean;
  isSuccessful?: boolean;
};

const SelectInput = forwardRef<HTMLSelectElement, SelectInputProps>(
  ({ className = "", hasError, isSuccessful, children, ...rest }, ref) => {
    const classes = [styles.control, className];

    if (hasError) {
      classes.push(styles.controlError);
    } else if (isSuccessful) {
      classes.push(styles.controlSuccess);
    }

    return (
      <select ref={ref} className={classes.join(" ")} {...rest}>
        {children}
      </select>
    );
  },
);

SelectInput.displayName = "SelectInput";

export default SelectInput;
