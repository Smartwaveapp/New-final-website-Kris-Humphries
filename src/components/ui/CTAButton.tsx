import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import styles from "./CTAButton.module.css";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

type BaseProps = {
  label: ReactNode;
  icon?: ReactNode;
  variant?: Variant;
  size?: Size;
  pill?: boolean;
  className?: string;
  isExternal?: boolean;
};

type CTAAnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type CTAButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type Props = CTAAnchorProps | CTAButtonProps;

const CTAButton = ({
  label,
  icon,
  variant = "primary",
  size = "md",
  pill,
  className = "",
  isExternal,
  ...rest
}: Props) => {
  const classes = [styles.button, styles[variant]];

  if (size === "sm") {
    classes.push(styles.sizeSm);
  } else if (size === "lg") {
    classes.push(styles.sizeLg);
  }

  if (pill) {
    classes.push(styles.pill);
  }

  if (className) {
    classes.push(className);
  }

  const content = (
    <>
      {icon && <span className={styles.icon}>{icon}</span>}
      <span>{label}</span>
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, ...anchorProps } = rest as CTAAnchorProps;
    const external = isExternal ?? /^https?:\/\//.test(href);

    if (external) {
      return (
        <a
          className={classes.join(" ")}
          href={href}
          target={anchorProps.target ?? "_blank"}
          rel={anchorProps.rel ?? "noopener noreferrer"}
          {...anchorProps}
        >
          {content}
        </a>
      );
    }

    return (
      <Link className={classes.join(" ")} href={href} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as CTAButtonProps;

  return (
    <button className={classes.join(" ")} {...buttonProps}>
      {content}
    </button>
  );
};

export default CTAButton;
