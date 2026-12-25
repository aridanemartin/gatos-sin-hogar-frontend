import { DateInput } from '@components/Inputs/DateInput/DateInput';
import { SelectInput } from '@components/Inputs/SelectInput/SelectInput';
import { TextInput } from '@components/Inputs/TextInput/TextInput';
import type React from 'react';
import styles from './GeneralInformationSection.module.css';
import type { CatFormData, CatFormFields } from '@interfaces/CatForm';
import type { typeToFlattenedError } from 'zod';
import { ImageInput } from '@components/Inputs/FileInput/ImageInput';

interface GeneralInformationProps {
  className?: string;
  nameRef: React.MutableRefObject<HTMLInputElement | null>;
  genderRef: React.MutableRefObject<HTMLSelectElement | null>;
  hasChipRef: React.MutableRefObject<HTMLSelectElement | null>;
  breedIdRef: React.MutableRefObject<HTMLSelectElement | null>;
  birthDateRef: React.MutableRefObject<HTMLInputElement | null>;
  spayedNeuteredRef: React.MutableRefObject<HTMLSelectElement | null>;
  hasLeukemiaRef: React.MutableRefObject<HTMLSelectElement | null>;
  hasPassedAwayRef: React.MutableRefObject<HTMLSelectElement | null>;
  catImageRef: React.MutableRefObject<HTMLInputElement | null>;
  selectedFormValues: CatFormFields;
  handleResetImage: () => void;
  formData: CatFormData;
  errors: typeToFlattenedError<CatFormFields>;
}

export const GeneralInformationSection = ({
  nameRef,
  genderRef,
  hasChipRef,
  breedIdRef,
  birthDateRef,
  spayedNeuteredRef,
  hasLeukemiaRef,
  hasPassedAwayRef,
  catImageRef,
  selectedFormValues,
  handleResetImage,
  formData,
  errors,
  className
}: GeneralInformationProps) => {
  return (
    <section className={className}>
      <h2>Información General</h2>
      <div className={styles.inputs}>
        <div>
          <ImageInput
            name="picture"
            label="Foto: "
            defaultImage={selectedFormValues.picture}
            ref={catImageRef}
            onReset={handleResetImage}
          />
        </div>
        <div className={styles.fields}>
          <TextInput
            name="name"
            label="Nombre"
            ref={nameRef}
            placeholder="Nombre"
            defaultValue={selectedFormValues.name}
            error={errors?.fieldErrors?.name && errors?.fieldErrors?.name[0]}
            isFullWidth
          />
          <SelectInput
            className={styles.halfField}
            name="gender"
            label="Género"
            options={formData.genders}
            ref={genderRef}
            defaultValue={selectedFormValues.gender as unknown as string}
          />
          <SelectInput
            className={styles.halfField}
            name="chip"
            label="Chip"
            isBooleanSelect={true}
            ref={hasChipRef}
            defaultValue={Boolean(selectedFormValues.hasChip).toString()}
          />
          <SelectInput
            className={styles.halfField}
            name="breed"
            label="Raza"
            hasEnumeratedOptions={true}
            options={formData.breeds}
            ref={breedIdRef}
          />
          <DateInput
            className={styles.halfField}
            name="birth_date"
            label="Fecha de nacimiento"
            ref={birthDateRef}
            defaultValue={selectedFormValues.birthDate}
            // error={errors?.fieldErrors?.birthDate[0]}
          />
          <SelectInput
            className={styles.halfField}
            name="spayed"
            label="Castrado/Esterilizado"
            isBooleanSelect={true}
            ref={spayedNeuteredRef}
            defaultValue={Boolean(selectedFormValues.spayedNeutered).toString()}
          />
          <SelectInput
            className={styles.halfField}
            name="leukemia"
            label="FeLV (Leucemia Felina)"
            isBooleanSelect={true}
            ref={hasLeukemiaRef}
            defaultValue={
              selectedFormValues.hasLeukemia === null
                ? 'null'
                : Boolean(selectedFormValues.hasLeukemia).toString()
            }
          />
          <SelectInput
            className={styles.halfField}
            name="passed"
            label="Ha Fallecido"
            isBooleanSelect={true}
            ref={hasPassedAwayRef}
            defaultValue={Boolean(selectedFormValues.hasPassedAway).toString()}
          />
        </div>
      </div>
    </section>
  );
};
