import type { ReactNode } from "react";
import layout from "@styles/layout.module.css";
import styles from "./ClosingCta.module.css";

interface ClosingCtaProps {
	title: string;
	/** The call to action, usually a primary <Button>. */
	action: ReactNode;
}

export const ClosingCta = ({ title, action }: ClosingCtaProps) => (
	<section>
		<div className={`${layout.wrap} ${styles.cta}`}>
			<h2 className={styles.title}>{title}</h2>
			{action}
		</div>
	</section>
);
