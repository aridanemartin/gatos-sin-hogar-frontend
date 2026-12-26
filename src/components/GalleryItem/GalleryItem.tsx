import { useState, type ReactNode } from "react";
import { CatIcon } from "@assets/icons/svg/CatIcon";
import styles from "./GalleryItem.module.css";

interface GalleryItemProps {
	name: string;
	/** Photo URL; anything that is not a string (e.g. a raw DB blob) shows the placeholder. */
	src?: unknown;
	gender?: string;
	birthDate?: string;
	description?: string;
	tags?: string[];
	/** Call to action shown under the details, e.g. an enquiry link. */
	action?: ReactNode;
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

export const GalleryItem = ({
	name,
	src,
	gender,
	birthDate,
	description,
	tags = [],
	action,
}: GalleryItemProps) => {
	// A URL can still fail (e.g. the stored file is gone): fall back to the icon.
	const [failed, setFailed] = useState(false);
	const hasPhoto = typeof src === "string" && src !== "" && !failed;
	const meta = [gender && GENDER_LABEL[gender], ageLabel(birthDate)]
		.filter(Boolean)
		.join(" · ");

	return (
		<article className={styles.card}>
			<div className={styles.photo}>
				{hasPhoto ? (
					<img src={src} alt={name} loading="lazy" onError={() => setFailed(true)} />
				) : (
					<CatIcon />
				)}
			</div>
			<h3 className={styles.name}>{name}</h3>
			{meta && <p className={styles.meta}>{meta}</p>}
			{description && <p className={styles.description}>{description}</p>}
			{tags.length > 0 && (
				<ul className={styles.tags}>
					{tags.map((tag) => (
						<li key={tag}>{tag}</li>
					))}
				</ul>
			)}
			{action && <div className={styles.action}>{action}</div>}
		</article>
	);
};
