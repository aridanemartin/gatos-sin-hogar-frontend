import layout from "@styles/layout.module.css";
import volunteersImgSrc from "@assets/pictures/volunteers.webp";
import styles from "./VolunteerOpening.module.css";

export const VolunteerOpening = () => (
	<section className={styles.opening}>
		<div className={`${layout.wrap} ${styles.text}`}>
			<p className={styles.eyebrow}>Voluntariado</p>
			<h1 className={styles.title}>
				Llenamos las barrigas, <span className={styles.second}>cuidamos las heridas,</span>{" "}
				<em className={styles.third}>
					pero sobre todo… les damos una segunda oportunidad.
				</em>
			</h1>
		</div>
		<figure className={layout.wrap}>
			{/* Shown whole at its own ratio: never crop the group photo. */}
			<img
				className={styles.photo}
				src={volunteersImgSrc}
				alt="Grupo de voluntarios con un gato en brazos"
				width={1599}
				height={1200}
				{...{ fetchpriority: "high" }}
			/>
		</figure>
	</section>
);
