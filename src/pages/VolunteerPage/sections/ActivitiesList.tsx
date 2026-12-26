import layout from "@styles/layout.module.css";
import styles from "./ActivitiesList.module.css";

interface Activity {
	title: string;
	text: string;
	/** Optional photo; without one the block is text only. */
	image?: { src: string; alt: string };
}

// Add an `image` to an activity once the association has a photo of it.
const ACTIVITIES: Activity[] = [
	{
		title: "Alimentación de las colonias",
		text: "Ayuda a alimentar a los gatos callejeros proporcionándoles comida en los puntos de alimentación establecidos. Garantizamos su bienestar y controlamos su estado de salud.",
	},
	{
		title: "Tratamiento básico",
		text: "Colabora en la atención veterinaria básica, como la desparasitación, administración de medicación y curas menores para garantizar la salud de los gatos rescatados.",
	},
	{
		title: "Recaudación de pienso y dinero",
		text: "Organiza y participa en campañas de recogida de alimento y donaciones para asegurar el sustento y atención médica de los gatos en nuestra protectora.",
	},
];

export const ActivitiesList = () => (
	<section className={`${layout.wrap} ${styles.section}`} aria-labelledby="activities-title">
		<h2 id="activities-title" className={styles.heading}>
			Qué hacemos
		</h2>
		<ol className={styles.list}>
			{ACTIVITIES.map((activity, index) => (
				<li
					key={activity.title}
					className={activity.image ? `${styles.item} ${styles.withImage}` : styles.item}
				>
					{activity.image && (
						<img
							className={styles.image}
							src={activity.image.src}
							alt={activity.image.alt}
							loading="lazy"
						/>
					)}
					<div>
						<h3 className={styles.title}>
							<span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
							{activity.title}
						</h3>
						<p className={styles.text}>{activity.text}</p>
					</div>
				</li>
			))}
		</ol>
	</section>
);
