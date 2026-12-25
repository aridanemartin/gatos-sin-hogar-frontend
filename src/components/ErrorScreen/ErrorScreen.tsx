import type { ReactNode } from "react";
import styles from "./ErrorScreen.module.css";
import { Button } from "@components/Button/Button";
import catNotFoundImage from "@assets/icons/catNotFound.webp";
import { useNavigate } from "react-router";

interface ErrorScreenProps {
	errorCode?: string;
	errorMessage: string;
	button?: ReactNode;
}

export const ErrorScreen = ({
	errorMessage,
	errorCode,
	button,
}: ErrorScreenProps) => {
	const navigate = useNavigate();

	const handleGoHome = () => {
		navigate("/");
	};

	const renderButton = () => {
		if (button) {
			return button;
		}
		return <Button variant="primary" text="Volver al inicio" onClick={handleGoHome} />;
	};

	return (
		<div className={styles.errorScreen}>
			<img src={catNotFoundImage} alt="Gato desconcertado" />
			{errorCode && <p className={styles.errorCode}>{errorCode}</p>}
			<p className={styles.message}>{errorMessage}</p>
			{renderButton()}
		</div>
	);
};
