import layout from "@styles/layout.module.css";
import { CONTACT_EMAIL, VOLUNTEER_MAILTO } from "@consts/contact";
import styles from "./JoinSteps.module.css";

export const JoinSteps = () => (
	<section className={`${layout.wrap} ${styles.section}`} aria-labelledby="join-title">
		<h2 id="join-title" className={styles.heading}>
			Cómo empezar
		</h2>
		<ol className={styles.list}>
			<li className={styles.step}>
				<h3>Escríbenos</h3>
				<p>
					Mándanos un correo a <a href={VOLUNTEER_MAILTO}>{CONTACT_EMAIL}</a> y
					cuéntanos qué te gustaría hacer y en qué zona vives.
				</p>
			</li>
			<li className={styles.step}>
				<h3>Te presentamos al equipo</h3>
				<p>Un voluntario con experiencia te acompaña las primeras veces.</p>
			</li>
			<li className={styles.step}>
				<h3>Elige tu horario</h3>
				<p>Con dos horas al mes ya ayudas; si puedes más, mejor.</p>
			</li>
		</ol>
	</section>
);
