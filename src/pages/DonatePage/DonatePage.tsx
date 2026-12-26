import { TeamingLogo } from "@assets/logos/TeamingLogo";
import feedingImgSrc from "@assets/pictures/testimonials/doramas.webp";
import { Button } from "@components/Button/Button";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, TEAMING_URL } from "@consts/contact";
import layout from "@styles/layout.module.css";
import styles from "./DonatePage.module.css";

const TEAMING_STEPS = [
	"Pulsa «Unirme en Teaming» y entrarás en nuestro grupo.",
	"Crea tu cuenta en Teaming y añade tu forma de pago.",
	"Desde entonces aportas 1 € cada mes. Puedes darte de baja cuando quieras.",
];

const ONE_OFF_HELP = [
	{
		title: "Compra pienso",
		text: "Cuando las colonias necesitan comida lo publicamos en Instagram: qué pienso hace falta y dónde llevarlo o cómo comprarlo.",
	},
	{
		title: "Ayuda con un tratamiento",
		text: "Si un gato necesita una operación o medicación, contamos su caso en Instagram y cómo puedes ayudar a pagarla.",
	},
];

export const DonatePage = () => (
	<>
		<section className={styles.band} aria-labelledby="donate-title">
			<div className={`${layout.wrap} ${styles.bandGrid}`}>
				<div className={styles.bandText}>
					<p className={styles.eyebrow}>Dona</p>
					<h1 id="donate-title" className={styles.title}>
						Con 1 € al mes nos ayudas a cuidarlos
					</h1>
					<p className={styles.lead}>
						Teaming es una plataforma de microdonaciones: te unes a nuestro grupo y cada
						mes aportas 1 €. Con lo que juntamos pagamos comida, esterilizaciones,
						revisiones y desparasitaciones.
					</p>
					<ol className={styles.steps}>
						{TEAMING_STEPS.map((step) => (
							<li key={step}>{step}</li>
						))}
					</ol>
				</div>
				<div className={styles.card}>
					<TeamingLogo className={styles.logo} />
					<p className={styles.amount}>
						1 €<span> al mes</span>
					</p>
					<p className={styles.since}>Nuestro grupo en Teaming desde 2015</p>
					<Button variant="primary" text="Unirme en Teaming" href={TEAMING_URL} />
					<p className={styles.url}>teaming.net/gatossinhogargc</p>
				</div>
			</div>
		</section>

		<section className={layout.wrap} aria-labelledby="one-off-title">
			<div className={styles.oneOff}>
				<div>
					<h2 id="one-off-title" className={styles.h2}>
						Ayuda puntual
					</h2>
					<p className={styles.intro}>
						Además, cuando surge una necesidad concreta la contamos en Instagram.
					</p>
					<ul className={styles.rows}>
						{ONE_OFF_HELP.map((item) => (
							<li key={item.title} className={styles.row}>
								<h3>{item.title}</h3>
								<p>{item.text}</p>
							</li>
						))}
					</ul>
					<div className={styles.instagram}>
						<Button
							variant="secondary"
							text={INSTAGRAM_HANDLE ? `Seguir @${INSTAGRAM_HANDLE}` : "Ver Instagram"}
							href={INSTAGRAM_URL}
						/>
						<p>Ahí verás qué hace falta en cada momento.</p>
					</div>
				</div>
				<figure className={styles.figure}>
					<img
						src={feedingImgSrc}
						alt="Un voluntario acaricia a un gato de una colonia"
						width={1600}
						height={902}
						loading="lazy"
					/>
					<figcaption>Un voluntario en una de nuestras colonias.</figcaption>
				</figure>
			</div>
		</section>
	</>
);
