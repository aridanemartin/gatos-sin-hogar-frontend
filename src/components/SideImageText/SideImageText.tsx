import type { ReactNode } from "react";
import styles from "./SideImageText.module.css";

type ImagePosition = "left" | "right" | "top";

const positionClass: Record<ImagePosition, string> = {
	left: styles.imageLeft,
	right: styles.imageRight,
	top: styles.imageTop,
};

interface SideImageTextProps {
	imageSrc: string;
	imageAlt: string;
	imagePosition?: ImagePosition;
	roundedImage?: boolean;
	className?: string;
	children: ReactNode;
}

export const SideImageText = ({
	imageSrc,
	imageAlt,
	imagePosition = "left",
	roundedImage = false,
	className,
	children,
}: SideImageTextProps) => {
	const classes = [styles.sideImageText, positionClass[imagePosition], className]
		.filter(Boolean)
		.join(" ");
	const imageClasses = [styles.image, roundedImage && styles.rounded]
		.filter(Boolean)
		.join(" ");

	return (
		<div className={classes}>
			<img className={imageClasses} src={imageSrc} alt={imageAlt} />
			<div className={styles.textContainer}>{children}</div>
		</div>
	);
};
