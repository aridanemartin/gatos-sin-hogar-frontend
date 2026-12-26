import { Button } from "@components/Button/Button";
import layout from "@styles/layout.module.css";
import volunteersImgSrc from "@assets/pictures/volunteers.webp";
import styles from "./AboutUs.module.css";

export const AboutUs = () => (
	<section className={`${layout.wrap} ${styles.about}`} aria-labelledby="about-title">
		<div className={styles.text}>
			<h2 id="about-title" className={styles.title}>
				¿Quiénes somos?
			</h2>
			<div className={styles.body}>
				<p>
					En Gatos Sin Hogar Gran Canaria transformamos la vida de los felinos urbanos a
					través de un sistema organizado de cuidado y protección. Con 9 colonias
					registradas y un equipo de voluntarios comprometidos, proporcionamos alimento,
					atención veterinaria y el calor de una familia a quienes más lo necesitan.
				</p>
				<p>
					Únete a nuestra red de guardianes felinos y ayúdanos a construir un Gran Canaria
					más compasivo.
				</p>
				<Button variant="link" text="Conoce al equipo" to="/sobre-nosotros" />
			</div>
		</div>
		<figure className={styles.figure}>
			{/* The photo always keeps its own 4:3 ratio: never crop the volunteers. */}
			<div className={styles.photo}>
				<img
					src={volunteersImgSrc}
					alt="Grupo de voluntarios con un gato en brazos"
					width={1599}
					height={1200}
					loading="lazy"
				/>
			</div>
			<figcaption>Parte del equipo de voluntarios.</figcaption>
		</figure>
	</section>
);
