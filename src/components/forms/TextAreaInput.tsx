import { forwardRef, type TextareaHTMLAttributes } from "react";
import styles from "./forms.module.css";

type TextAreaInputProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  hasError?: boolean;
  isSuccessful?: boolean;
};

const TextAreaInput = forwardRef<HTMLTextAreaElement, TextAreaInputProps>(
  ({ className = "", hasError, isSuccessful, ...rest }, ref) => {
    const classes = [styles.control, styles.textarea, className];

    if (hasError) {
      classes.push(styles.controlError);
    } else if (isSuccessful) {
      classes.push(styles.controlSuccess);
    }

    return <textarea ref={ref} className={classes.join(" ")} {...rest} />;
  },
);

TextAreaInput.displayName = "TextAreaInput";

export default TextAreaInput;
