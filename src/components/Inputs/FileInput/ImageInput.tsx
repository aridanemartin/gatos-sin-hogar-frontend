import { type ChangeEvent, type Ref, forwardRef, useEffect, useState } from "react";
import { CatIcon } from "@assets/icons/svg/CatIcon";
import styles from "./ImageInput.module.css";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const ImageInput = forwardRef(function ImageInput(
	{
		name,
		label,
		defaultImage,
		onReset,
	}: {
		name: string;
		defaultImage?: string;
		label: string;
		onReset: () => void;
	},
	ref: Ref<HTMLInputElement>,
) {
	const [previewUrl, setPreviewUrl] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (defaultImage) {
			setPreviewUrl(defaultImage);
		}
	}, [defaultImage]);

	const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
		const file = event?.target?.files?.[0];
		if (!file) return;
		if (!ACCEPTED_TYPES.includes(file.type)) {
			setError("Sube la foto en JPG, PNG o WebP.");
			setPreviewUrl("");
			onReset();
			return;
		}
		setPreviewUrl(URL.createObjectURL(file));
		setError("");
	};

	const handleResetImage = () => {
		setPreviewUrl("");
		setError("");
		onReset();
	};

	return (
		<div className={styles.imageInput}>
			<div className={styles.preview}>
				{previewUrl ? <img src={previewUrl} alt="Vista previa de la foto" /> : <CatIcon />}
			</div>
			<div className={styles.controls}>
				<span className={styles.label}>{label}</span>
				<div className={styles.buttons}>
					<label className={styles.pick} htmlFor={name}>
						{previewUrl ? "Cambiar foto" : "Añadir foto"}
					</label>
					<input
						id={name}
						className={styles.file}
						type="file"
						accept={ACCEPTED_TYPES.join(",")}
						name={name}
						ref={ref}
						onChange={handleFileChange}
						aria-describedby={`${name}-hint`}
					/>
					{previewUrl && (
						<button type="button" className={styles.remove} onClick={handleResetImage}>
							Quitar
						</button>
					)}
				</div>
				<p id={`${name}-hint`} className={error ? styles.error : styles.hint}>
					{error || "JPG, PNG o WebP"}
				</p>
			</div>
		</div>
	);
});
