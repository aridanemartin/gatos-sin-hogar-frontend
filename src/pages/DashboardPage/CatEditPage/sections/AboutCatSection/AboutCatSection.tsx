import type React from "react";
import type { typeToFlattenedError } from "zod";
import { TextAreaInput } from "@components/Inputs/TextAreaInput/TextAreaInput";
import type { CatFormFields } from "@interfaces/CatForm";
import block from "../formBlock.module.css";

interface AboutCatSectionProps {
	descriptionRef: React.MutableRefObject<HTMLTextAreaElement | null>;
	personalityRef: React.MutableRefObject<HTMLTextAreaElement | null>;
	selectedFormValues: CatFormFields;
	errors: typeToFlattenedError<CatFormFields>;
}

export const AboutCatSection = ({
	descriptionRef,
	personalityRef,
	selectedFormValues,
	errors,
}: AboutCatSectionProps) => (
	<fieldset className={`${block.block} ${block.stack}`}>
		<legend className={block.title}>
			{selectedFormValues?.name ? `Sobre ${selectedFormValues.name}` : "Sobre el gato"}
		</legend>
		<TextAreaInput
			name="description"
			label="Descripción (sale en Adopta)"
			ref={descriptionRef}
			placeholder="Mínimo 20 caracteres"
			defaultValue={selectedFormValues.description}
			error={errors?.fieldErrors?.description?.[0]}
			numberOfRows={4}
		/>
		<TextAreaInput
			name="personality"
			label="Personalidad"
			ref={personalityRef}
			placeholder="Mínimo 20 caracteres"
			defaultValue={selectedFormValues.personality}
			error={errors?.fieldErrors?.personality?.[0]}
		/>
	</fieldset>
);
