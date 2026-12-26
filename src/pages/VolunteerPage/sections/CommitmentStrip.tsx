import layout from "@styles/layout.module.css";
import styles from "./CommitmentStrip.module.css";

export const CommitmentStrip = () => (
	<section className={styles.strip}>
		<p className={`${layout.wrap} ${styles.text}`}>
			<strong>2 horas al mes</strong> es todo lo que necesitas para empezar.
		</p>
	</section>
);
