import { CatIcon } from "@assets/icons/svg/CatIcon";
import styles from "./GalleryItem.module.css";

interface GalleryItemProps {
	src?: string;
	id: string;
	name: string;
	onClick?: () => void;
}

export const GalleryItem = ({ src, name, onClick }: GalleryItemProps) => {
	const classes = [styles.galleryItem, src && onClick && styles.clickable]
		.filter(Boolean)
		.join(" ");

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: keyboard navigation pending (rework)
		<div className={classes} onClick={src ? onClick : undefined}>
			{src ? <img className={styles.image} src={src} alt={name} /> : <CatIcon />}
			<div className={styles.overlay}>
				<h2 className={styles.title}>{name}</h2>
			</div>
		</div>
	);
};
