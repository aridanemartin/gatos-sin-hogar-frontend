import { type FormEvent, useContext, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { typeToFlattenedError } from "zod";
import { Button } from "@components/Button/Button";
import { ErrorScreen } from "@components/ErrorScreen/ErrorScreen";
import { environment } from "@consts/environments";
import { CatEditFormContext } from "@contexts/CatFormContext";
import { type FetchCatDataResult, useFetchCatData } from "@hooks/useFetchCatData";
import { UseFormSetupData } from "@hooks/UseFormSetupData";
import UseToast from "@hooks/UseToast";
import { type CatFormFields, CatFormSchema, type GenderType } from "@interfaces/CatForm";
import layout from "@styles/layout.module.css";
import { AboutCatSection } from "./sections/AboutCatSection/AboutCatSection";
import { GeneralInformationSection } from "./sections/GeneralInformationSection/GeneralInformationSection";
import { HealthSection } from "./sections/HealthSection/HealthSection";
import { LocationSection } from "./sections/LocationSection/LocationSection";
import styles from "./CatEditPage.module.css";

const NO_ERRORS = {} as typeToFlattenedError<CatFormFields>;

/** "true" / "false" / "null" from a yes-no-unknown select. */
const readBool = (value?: string) => (value === "null" || value === undefined ? null : value === "true");

export const CatEditPage = ({ isEditPage }: { isEditPage?: boolean }) => {
	const { baseUrl } = environment;
	const { catId } = useParams();
	const navigate = useNavigate();
	const { toastSuccess, toastError } = UseToast();

	const [errors, setErrors] = useState(NO_ERRORS);
	const [saving, setSaving] = useState(false);

	const { selectedFormValues, setSelectedFormValues } = useContext(CatEditFormContext);
	const {
		loading: fetchCatDataLoading,
		catData,
		error: fetchCatDataError,
	}: FetchCatDataResult = useFetchCatData(catId, baseUrl);

	const birthDateRef = useRef<HTMLInputElement>(null);
	const breedIdRef = useRef<HTMLSelectElement>(null);
	const catImageRef = useRef<HTMLInputElement>(null);
	const clinicIdRef = useRef<HTMLSelectElement>(null);
	const descriptionRef = useRef<HTMLTextAreaElement>(null);
	const dietaryNeedsRef = useRef<HTMLTextAreaElement>(null);
	const genderRef = useRef<HTMLSelectElement>(null);
	const hasChipRef = useRef<HTMLSelectElement>(null);
	const hasLeukemiaRef = useRef<HTMLSelectElement>(null);
	const hasPassedAwayRef = useRef<HTMLSelectElement>(null);
	const medicalConditionsRef = useRef<HTMLTextAreaElement>(null);
	const nameRef = useRef<HTMLInputElement>(null);
	const personalityRef = useRef<HTMLTextAreaElement>(null);
	const spayedNeuteredRef = useRef<HTMLSelectElement>(null);

	const handleResetImage = () => {
		if (catImageRef.current) catImageRef.current.value = "";
	};

	const formData = UseFormSetupData();

	useEffect(() => {
		if (catData) setSelectedFormValues(catData);
	}, [catData, setSelectedFormValues]);

	const handleCatFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const formFields: CatFormFields = {
			birthDate: birthDateRef.current?.value || "",
			breedId: breedIdRef.current?.value ? Number(breedIdRef.current.value) : null,
			clinicId: clinicIdRef.current?.value ? Number(clinicIdRef.current.value) : null,
			description: descriptionRef.current?.value || "",
			dietaryNeeds: dietaryNeedsRef.current?.value || "",
			gender: (genderRef.current?.value as GenderType) || "UNKNOWN",
			hasChip: readBool(hasChipRef.current?.value) === true,
			hasLeukemia: readBool(hasLeukemiaRef.current?.value),
			hasPassedAway: readBool(hasPassedAwayRef.current?.value) === true,
			locationId: selectedFormValues.locationId ? Number(selectedFormValues.locationId) : null,
			medicalConditions: medicalConditionsRef.current?.value || "",
			name: nameRef.current?.value || "",
			personality: personalityRef.current?.value || "",
			picture: selectedFormValues.picture || "",
			spayedNeutered: readBool(spayedNeuteredRef.current?.value),
		};

		const parsed = CatFormSchema.safeParse(formFields);
		if (!parsed.success) {
			setErrors(parsed.error.flatten());
			toastError("Revisa los campos marcados en rojo.");
			return;
		}
		setErrors(NO_ERRORS);
		setSaving(true);

		try {
			const response = await fetch(`${baseUrl}/cats/${catId ?? ""}`, {
				method: catId ? "PUT" : "POST",
				headers: { "Content-Type": "application/json" },
				credentials: "include",
				body: JSON.stringify(parsed.data),
			});
			if (!response.ok) throw new Error(`Save failed: ${response.status}`);

			// A new cat only has an id once the server has created it.
			const savedId = catId ?? String((await response.json())?.insertId ?? "");
			const file = catImageRef.current?.files?.[0];
			if (file && savedId) {
				const upload = new FormData();
				upload.append("picture", file);
				const uploadResponse = await fetch(`${baseUrl}/cats/upload-image/${savedId}`, {
					method: "POST",
					credentials: "include",
					body: upload,
				});
				if (!uploadResponse.ok) {
					toastError("Los datos se guardaron, pero la foto no se pudo subir.");
					return;
				}
			}

			toastSuccess("Gato guardado.");
			if (!catId && savedId) navigate(`/dashboard/gatos/${savedId}/edit`, { replace: true });
		} catch {
			toastError("No se pudo guardar el gato. Inténtalo de nuevo.");
		} finally {
			setSaving(false);
		}
	};

	if (fetchCatDataError) {
		return <ErrorScreen errorMessage="No se pudo cargar este gato" description={fetchCatDataError} />;
	}

	if (fetchCatDataLoading && isEditPage) {
		return <p className={layout.wrap}>Cargando…</p>;
	}

	const title = isEditPage
		? `Editar a ${selectedFormValues.name || "este gato"}`
		: "Nuevo gato";

	return (
		<form onSubmit={handleCatFormSubmit} className={styles.page} noValidate>
			<div className={`${layout.wrap} ${styles.column}`}>
				<p className={styles.crumb}>
					<Link to="/adopta">← Gatos en adopción</Link>
				</p>
				<h1 className={styles.title}>{title}</h1>

				<GeneralInformationSection
					birthDateRef={birthDateRef}
					breedIdRef={breedIdRef}
					catImageRef={catImageRef}
					errors={errors}
					formData={formData}
					genderRef={genderRef}
					handleResetImage={handleResetImage}
					nameRef={nameRef}
					selectedFormValues={selectedFormValues}
				/>
				<HealthSection
					spayedNeuteredRef={spayedNeuteredRef}
					hasChipRef={hasChipRef}
					hasLeukemiaRef={hasLeukemiaRef}
					hasPassedAwayRef={hasPassedAwayRef}
					dietaryNeedsRef={dietaryNeedsRef}
					medicalConditionsRef={medicalConditionsRef}
					clinicIdRef={clinicIdRef}
					selectedFormValues={selectedFormValues}
					formData={formData}
				/>
				<AboutCatSection
					descriptionRef={descriptionRef}
					personalityRef={personalityRef}
					selectedFormValues={selectedFormValues}
					errors={errors}
				/>
				<LocationSection
					locations={formData.locations}
					catId={catId}
					catLocationId={selectedFormValues.locationId}
				/>
			</div>

			<div className={styles.saveBar}>
				<div className={`${layout.wrap} ${styles.saveInner}`}>
					<Button variant="secondary" text="Cancelar" onClick={() => navigate(-1)} />
					<Button
						variant="primary"
						type="submit"
						text={saving ? "Guardando…" : "Guardar cambios"}
						disabled={saving}
					/>
				</div>
			</div>
		</form>
	);
};
