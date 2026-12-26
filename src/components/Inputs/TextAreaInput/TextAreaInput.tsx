import { forwardRef, type Ref, type ChangeEvent, useState, useEffect } from 'react';
import field from '../field.module.css';
import styles from './TextAreaInput.module.css';

interface TextAreaInputProps {
  name: string;
  label: string;
  placeholder: string;
  defaultValue?: string;
  error?: string;
  numberOfRows?: number;
  className?: string;
}

export const TextAreaInput = forwardRef(function TextAreaInput(
  {
    name,
    label,
    placeholder,
    error,
    defaultValue = '',
    numberOfRows = 2,
    className
  }: TextAreaInputProps,
  ref: Ref<HTMLTextAreaElement>
) {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const { value } = event.target;
    setValue(value);
  };

  return (
    <div className={[field.field, field.fullWidth, className].filter(Boolean).join(" ")}>
      <label className={field.label} htmlFor={name}>{label}</label>
      <textarea
        id={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${field.control} ${styles.textarea}`}
        name={name}
        ref={ref}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        style={{ height: `calc(${numberOfRows * 1.5}rem + 2 * var(--space-m) + 2px)` }}
      />
      {error && (
        <p id={`${name}-error`} className={field.error}>
          {error}
        </p>
      )}
    </div>
  );
});
