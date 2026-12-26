import type React from "react";
import type { typeToFlattenedError } from "zod";
import { DateInput } from "@components/Inputs/DateInput/DateInput";
import { ImageInput } from "@components/Inputs/FileInput/ImageInput";
import { SelectInput } from "@components/Inputs/SelectInput/SelectInput";
import { TextInput } from "@components/Inputs/TextInput/TextInput";
import type { CatFormData, CatFormFields } from "@interfaces/CatForm";
import block from "../formBlock.module.css";

const GENDER_LABELS: Record<string, string> = {
	UNKNOWN: "Se desconoce",
	MALE: "Macho",
	FEMALE: "Hembra",
};

interface GeneralInformationProps {
	nameRef: React.MutableRefObject<HTMLInputElement | null>;
	genderRef: React.MutableRefObject<HTMLSelectElement | null>;
	breedIdRef: React.MutableRefObject<HTMLSelectElement | null>;
	birthDateRef: React.MutableRefObject<HTMLInputElement | null>;
	catImageRef: React.MutableRefObject<HTMLInputElement | null>;
	selectedFormValues: CatFormFields;
	handleResetImage: () => void;
	formData: CatFormData;
	errors: typeToFlattenedError<CatFormFields>;
}

export const GeneralInformationSection = ({
	nameRef,
	genderRef,
	breedIdRef,
	birthDateRef,
	catImageRef,
	selectedFormValues,
	handleResetImage,
	formData,
	errors,
}: GeneralInformationProps) => (
	<fieldset className={block.block}>
		<legend className={block.title}>Foto y datos básicos</legend>
		<ImageInput
			name="picture"
			label="Foto"
			defaultImage={selectedFormValues.picture}
			ref={catImageRef}
			onReset={handleResetImage}
		/>
		<div className={block.grid}>
			<TextInput
				name="name"
				label="Nombre"
				ref={nameRef}
				defaultValue={selectedFormValues.name}
				error={errors?.fieldErrors?.name?.[0]}
			/>
			<SelectInput
				name="gender"
				label="Sexo"
				options={formData.genders}
				optionLabels={GENDER_LABELS}
				ref={genderRef}
				defaultValue={selectedFormValues.gender}
			/>
			<DateInput
				name="birth_date"
				label="Fecha de nacimiento"
				ref={birthDateRef}
				defaultValue={selectedFormValues.birthDate}
				error={Boolean(errors?.fieldErrors?.birthDate?.length)}
			/>
			<SelectInput
				name="breed"
				label="Raza"
				hasEnumeratedOptions
				options={formData.breeds}
				emptyOption="Sin especificar"
				ref={breedIdRef}
				defaultValue={selectedFormValues.breedId ? String(selectedFormValues.breedId) : ""}
			/>
		</div>
	</fieldset>
);
