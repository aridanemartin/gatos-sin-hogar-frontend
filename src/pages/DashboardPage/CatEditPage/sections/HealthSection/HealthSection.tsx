import type React from "react";
import { SelectInput } from "@components/Inputs/SelectInput/SelectInput";
import { TextAreaInput } from "@components/Inputs/TextAreaInput/TextAreaInput";
import type { CatFormData, CatFormFields } from "@interfaces/CatForm";
import block from "../formBlock.module.css";

interface HealthSectionProps {
	spayedNeuteredRef: React.MutableRefObject<HTMLSelectElement | null>;
	hasChipRef: React.MutableRefObject<HTMLSelectElement | null>;
	hasLeukemiaRef: React.MutableRefObject<HTMLSelectElement | null>;
	hasPassedAwayRef: React.MutableRefObject<HTMLSelectElement | null>;
	dietaryNeedsRef: React.MutableRefObject<HTMLTextAreaElement | null>;
	medicalConditionsRef: React.MutableRefObject<HTMLTextAreaElement | null>;
	clinicIdRef: React.MutableRefObject<HTMLSelectElement | null>;
	selectedFormValues: CatFormFields;
	formData: CatFormData;
}

const boolValue = (value: boolean | null | undefined) =>
	value === null || value === undefined ? "null" : String(value);

export const HealthSection = ({
	spayedNeuteredRef,
	hasChipRef,
	hasLeukemiaRef,
	hasPassedAwayRef,
	dietaryNeedsRef,
	medicalConditionsRef,
	clinicIdRef,
	selectedFormValues,
	formData,
}: HealthSectionProps) => (
	<fieldset className={block.block}>
		<legend className={block.title}>Salud</legend>
		<div className={block.grid}>
			<SelectInput
				name="spayed"
				label="Esterilizado"
				isBooleanSelect
				ref={spayedNeuteredRef}
				defaultValue={boolValue(selectedFormValues.spayedNeutered)}
			/>
			<SelectInput
				name="chip"
				label="Chip"
				isBooleanSelect
				ref={hasChipRef}
				defaultValue={boolValue(selectedFormValues.hasChip)}
			/>
			<SelectInput
				name="leukemia"
				label="FeLV (leucemia felina)"
				isBooleanSelect
				ref={hasLeukemiaRef}
				defaultValue={boolValue(selectedFormValues.hasLeukemia)}
			/>
			<SelectInput
				name="passed"
				label="Ha fallecido"
				isBooleanSelect
				ref={hasPassedAwayRef}
				defaultValue={boolValue(selectedFormValues.hasPassedAway)}
			/>
		</div>
		<div className={block.stack}>
			<TextAreaInput
				name="dietary_needs"
				label="Dieta específica"
				placeholder="Por ejemplo: pienso renal"
				ref={dietaryNeedsRef}
				defaultValue={selectedFormValues.dietaryNeeds}
			/>
		</div>
		<div className={block.stack}>
			<TextAreaInput
				name="medical_conditions"
				label="Condiciones médicas"
				placeholder="Por ejemplo: alergia, tratamiento en curso"
				ref={medicalConditionsRef}
				defaultValue={selectedFormValues.medicalConditions}
			/>
		</div>
		<div className={block.stack}>
			<SelectInput
				name="clinicId"
				label="Clínica asignada"
				hasEnumeratedOptions
				options={formData.clinics}
				emptyOption="Ninguna"
				ref={clinicIdRef}
				defaultValue={selectedFormValues.clinicId ? String(selectedFormValues.clinicId) : ""}
			/>
		</div>
	</fieldset>
);
