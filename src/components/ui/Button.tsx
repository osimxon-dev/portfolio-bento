import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { Link } from "react-router";
import type { LinkProps } from "react-router";
import { buttonClass } from "./button-styles";
import type { ButtonVariant } from "./button-styles";

type WithVariant = { variant?: ButtonVariant };

export function Button({ variant, className = "", type = "button", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & WithVariant) {
  return <button type={type} className={buttonClass(variant, className)} {...rest} />;
}

/** Internal navigation styled as a button. */
export function LinkButton({ variant, className = "", ...rest }: LinkProps & WithVariant) {
  return <Link className={buttonClass(variant, className)} {...rest} />;
}

/** External link or download styled as a button. */
export function AnchorButton({ variant, className = "", ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & WithVariant) {
  return <a className={buttonClass(variant, className)} {...rest} />;
}
