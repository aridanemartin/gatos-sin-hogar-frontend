import type { ReactNode } from "react";
import styles from "./TwoColumnsLayout.module.css";

interface TwoColumnsLayoutProps {
	leftColumnContent: ReactNode;
	rightColumnContent: ReactNode;
	className?: string;
}

export const TwoColumnsLayout = ({
	leftColumnContent,
	rightColumnContent,
	className,
}: TwoColumnsLayoutProps) => {
	const classes = [styles.twoColumnsLayout, className].filter(Boolean).join(" ");

	return (
		<div className={classes}>
			<div>{leftColumnContent}</div>
			<div>{rightColumnContent}</div>
		</div>
	);
};
