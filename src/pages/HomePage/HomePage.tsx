import { TestimonialsSlider } from "@components/TestimonialsSlider/TestimonialsSlider";
import styles from "./HomePage.module.css";
import { slides } from "@components/TestimonialsSlider/testimonialData";
import { Button } from "@components/Button/Button";
import { SideImageText } from "@components/SideImageText/SideImageText";
import { TwoColumnsLayout } from "@components/TwoColumnsLayout/TwoColumnsLayout";
import portadaImgSrc from "@assets/pictures/heroGatoNaranja.webp";

export const HomePage = () => {
	return (
		<section>
			<SideImageText
				className={styles.hero}
				imageSrc={portadaImgSrc}
				imageAlt="Gato naranja caminando en un patio"
				imagePosition="right"
				roundedImage
			>
				<h1 className={styles.heroTitle}>
					<strong>
						Salvamos las
						<br /> vidas {""}
					</strong>
					de
					<br /> gatos sin hogar
				</h1>
				<div className={styles.heroActions}>
					<Button text="hazte voluntario" onClick={() => {}} />
					<Button text="Ayuda con una donación" onClick={() => {}} />
				</div>
			</SideImageText>
			<TwoColumnsLayout
				className={styles.about}
				leftColumnContent={
					<>
						<h2>¿Quiénes somos?</h2>
						<p>
							En Gatos Sin Hogar Gran Canaria transformamos la vida de los
							felinos urbanos a través de un sistema organizado de cuidado y
							protección. Con 9 colonias registradas y un equipo de voluntarios
							comprometidos, proporcionamos alimento, atención veterinaria y el
							calor de una familia a quienes más lo necesitan.
						</p>
						<p>
							Únete a nuestra red de guardianes felinos y ayúdanos a construir
							un Gran Canaria más compasivo.
						</p>
						<Button text="Leer más" onClick={() => {}} />
					</>
				}
				rightColumnContent={<p>hola</p>}
			/>
			<TestimonialsSlider slides={slides} />
		</section>
	);
};
