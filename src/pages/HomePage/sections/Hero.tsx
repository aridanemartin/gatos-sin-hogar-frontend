import { Button } from "@components/Button/Button";
import layout from "@styles/layout.module.css";
import heroImgSrc from "@assets/pictures/mirandaPortada.webp";
import styles from "./Hero.module.css";

export const Hero = () => (
	<section className={styles.hero}>
		<img
			className={styles.image}
			src={heroImgSrc}
			alt="Gato blanco y negro mirando hacia arriba en un jardín"
			// React 18 has no typed fetchPriority prop; pass the raw attribute.
			{...{ fetchpriority: "high" }}
		/>
		<div className={`${layout.wrap} ${styles.content}`}>
			<h1 className={styles.title}>Salvamos las vidas de gatos sin hogar</h1>
			<p className={styles.lead}>
				Alimentamos colonias, curamos heridas y les damos una segunda oportunidad.
			</p>
			<div className={styles.actions}>
				<Button variant="primary" text="Hazte voluntario" to="/voluntariado" />
				<Button variant="secondary" text="Haz una donación" to="/dona" />
			</div>
		</div>
	</section>
);
