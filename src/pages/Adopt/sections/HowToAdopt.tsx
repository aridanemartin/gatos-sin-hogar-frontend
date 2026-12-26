import { Button } from "@components/Button/Button";
import { adoptionMailto } from "@consts/contact";
import layout from "@styles/layout.module.css";
import styles from "./HowToAdopt.module.css";

export const HowToAdopt = () => (
	<section className={styles.band} aria-labelledby="how-title">
		<div className={`${layout.wrap} ${styles.inner}`}>
			<h2 id="how-title" className={styles.heading}>
				Cómo adoptar
			</h2>
			<ol className={styles.steps}>
				<li>
					<h3>Escríbenos</h3>
					<p>Dinos qué gato te interesa, o cuéntanos qué buscas y te ayudamos a elegir.</p>
				</li>
				<li>
					<h3>Os conocéis</h3>
					<p>Quedamos para que conozcas al gato y resolvemos tus dudas.</p>
				</li>
				<li>
					<h3>Se va contigo</h3>
					<p>Firmamos la adopción y te acompañamos las primeras semanas.</p>
				</li>
			</ol>
			<Button variant="primary" text="Quiero adoptar" href={adoptionMailto()} />
		</div>
	</section>
);
