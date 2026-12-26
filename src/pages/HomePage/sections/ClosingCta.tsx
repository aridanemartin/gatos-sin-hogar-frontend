import { Button } from "@components/Button/Button";
import layout from "@styles/layout.module.css";
import styles from "./ClosingCta.module.css";

export const ClosingCta = () => (
	<section className={`${layout.wrap} ${styles.cta}`}>
		<h2 className={styles.title}>Con dos horas al mes ya cambias vidas.</h2>
		<Button variant="primary" text="Quiero ser voluntario" to="/voluntariado" />
	</section>
);
