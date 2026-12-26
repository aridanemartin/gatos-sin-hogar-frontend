import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "link";

interface ButtonProps {
	text: string;
	variant?: ButtonVariant;
	/** When set, renders a router link instead of a <button> (onClick is ignored). */
	to?: string;
	/** External or mailto link, rendered as a plain <a> (onClick is ignored). */
	href?: string;
	onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
	type?: "button" | "submit" | "reset";
	disabled?: boolean;
	className?: string;
}

export const Button = ({
	text,
	variant = "secondary",
	to,
	href,
	onClick,
	type = "button",
	disabled,
	className,
}: ButtonProps) => {
	const classes = [styles.button, styles[variant], className]
		.filter(Boolean)
		.join(" ");

	if (href) {
		return (
			<a href={href} className={classes}>
				{text}
			</a>
		);
	}

	if (to) {
		return (
			<Link to={to} className={classes}>
				{text}
			</Link>
		);
	}

	return (
		<button type={type} className={classes} onClick={onClick} disabled={disabled}>
			{text}
		</button>
	);
};
