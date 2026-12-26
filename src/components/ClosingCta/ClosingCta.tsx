import type { ReactNode } from "react";
import layout from "@styles/layout.module.css";
import styles from "./ClosingCta.module.css";

interface ClosingCtaProps {
	title: string;
	/** The call to action, usually a primary <Button>. */
	action: ReactNode;
	/** "dark" renders a full-width ink band. */
	tone?: "light" | "dark";
}

export const ClosingCta = ({ title, action, tone = "light" }: ClosingCtaProps) => (
	<section className={tone === "dark" ? styles.dark : undefined}>
		<div className={`${layout.wrap} ${styles.cta}`}>
			<h2 className={styles.title}>{title}</h2>
			{action}
		</div>
	</section>
);
