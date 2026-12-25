import type { ReactNode } from "react";
import styles from "./Title.module.css";
import type { TitleVariant } from "./Title.types";

interface TitleProps {
	variant: TitleVariant;
	children: ReactNode;
	className?: string;
}

export const Title = ({ variant, className, children }: TitleProps) => {
	const Tag = variant;
	const classes = [styles.title, styles[variant], className]
		.filter(Boolean)
		.join(" ");

	return <Tag className={classes}>{children}</Tag>;
};
