import type { ReactNode } from "react";
import { Button } from "@components/Button/Button";
import catNotFoundImage from "@assets/icons/catNotFound.webp";
import styles from "./ErrorScreen.module.css";

interface ErrorScreenProps {
	/** Shown small above the title, e.g. "404". */
	errorCode?: string;
	/** Page title (h1). */
	errorMessage: string;
	description?: string;
	/** Replaces the default actions. */
	button?: ReactNode;
}

export const ErrorScreen = ({
	errorMessage,
	errorCode,
	description,
	button,
}: ErrorScreenProps) => (
	<section className={styles.errorScreen}>
		<img className={styles.image} src={catNotFoundImage} alt="" width={160} height={160} />
		{errorCode && <p className={styles.errorCode}>Error {errorCode}</p>}
		<h1 className={styles.title}>{errorMessage}</h1>
		{description && <p className={styles.description}>{description}</p>}
		<div className={styles.actions}>
			{button ?? (
				<>
					<Button variant="primary" text="Ver gatos en adopción" to="/adopta" />
					<Button variant="secondary" text="Volver al inicio" to="/" />
				</>
			)}
		</div>
	</section>
);
