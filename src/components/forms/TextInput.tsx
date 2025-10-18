import { forwardRef, type InputHTMLAttributes } from "react";
import styles from "./forms.module.css";

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
  isSuccessful?: boolean;
};

const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ className = "", hasError, isSuccessful, type = "text", ...rest }, ref) => {
    const classes = [styles.control, className];

    if (hasError) {
      classes.push(styles.controlError);
    } else if (isSuccessful) {
      classes.push(styles.controlSuccess);
    }

    return <input ref={ref} className={classes.join(" ")} type={type} {...rest} />;
  },
);

TextInput.displayName = "TextInput";

export default TextInput;
