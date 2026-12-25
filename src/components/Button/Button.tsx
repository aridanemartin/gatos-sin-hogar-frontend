import type { MouseEvent } from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "tertiary";

interface ButtonProps {
	text: string;
	onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
	variant?: ButtonVariant;
	type?: "button" | "submit" | "reset";
	disabled?: boolean;
	className?: string;
}

export const Button = ({
	text,
	onClick,
	variant = "secondary",
	type = "button",
	disabled,
	className,
}: ButtonProps) => {
	const classes = [styles.button, styles[variant], className]
		.filter(Boolean)
		.join(" ");

	return (
		<button type={type} className={classes} onClick={onClick} disabled={disabled}>
			{text}
		</button>
	);
};
