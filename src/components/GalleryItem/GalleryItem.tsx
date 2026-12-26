import { Link } from "react-router-dom";
import { CatIcon } from "@assets/icons/svg/CatIcon";
import styles from "./GalleryItem.module.css";

interface GalleryItemProps {
	name: string;
	/** Photo URL; anything that is not a string (e.g. a raw DB blob) shows the placeholder. */
	src?: unknown;
	gender?: string;
	birthDate?: string;
	/** Detail page; when set the whole card is a link. */
	href?: string;
}

const GENDER_LABEL: Record<string, string> = { MALE: "Macho", FEMALE: "Hembra" };

function ageLabel(birthDate?: string): string | undefined {
	if (!birthDate) return undefined;
	const born = new Date(birthDate);
	if (Number.isNaN(born.getTime())) return undefined;
	const now = new Date();
	let years = now.getFullYear() - born.getFullYear();
	const beforeBirthday =
		now.getMonth() < born.getMonth() ||
		(now.getMonth() === born.getMonth() && now.getDate() < born.getDate());
	if (beforeBirthday) years -= 1;
	if (years < 1) return "Menos de 1 año";
	return years === 1 ? "1 año" : `${years} años`;
}

export const GalleryItem = ({ name, src, gender, birthDate, href }: GalleryItemProps) => {
	const meta = [gender && GENDER_LABEL[gender], ageLabel(birthDate)]
		.filter(Boolean)
		.join(" · ");

	const content = (
		<>
			<div className={styles.photo}>
				{typeof src === "string" && src ? (
					<img src={src} alt="" loading="lazy" />
				) : (
					<CatIcon />
				)}
			</div>
			<h3 className={styles.name}>{name}</h3>
			{meta && <p className={styles.meta}>{meta}</p>}
		</>
	);

	return (
		<article className={styles.card}>
			{href ? (
				<Link to={href} className={styles.link}>
					{content}
				</Link>
			) : (
				content
			)}
		</article>
	);
};
