import layout from "@styles/layout.module.css";
import styles from "./MissionStrip.module.css";

const MISSION = [
	{ title: "Llenamos las barrigas", text: "Puntos de alimentación diarios en 9 colonias." },
	{ title: "Cuidamos las heridas", text: "Desparasitación, medicación y curas menores." },
	{ title: "Les damos otra oportunidad", text: "Esterilización, adopción y seguimiento." },
];

export const MissionStrip = () => (
	<section className={styles.strip} aria-label="Qué hacemos">
		<ol className={`${layout.wrap} ${styles.list}`}>
			{MISSION.map((item, index) => (
				<li key={item.title} className={styles.item}>
					<span className={styles.number} aria-hidden="true">
						{String(index + 1).padStart(2, "0")}
					</span>
					<h2 className={styles.title}>{item.title}</h2>
					<p className={styles.text}>{item.text}</p>
				</li>
			))}
		</ol>
	</section>
);
