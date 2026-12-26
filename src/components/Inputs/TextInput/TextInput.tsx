import { forwardRef, useState, type ChangeEvent, type Ref, useEffect } from 'react';
import field from '../field.module.css';

interface TextInputProps {
  name: string;
  label: string;
  placeholder?: string;
  defaultValue?: string;
  error?: string;
  isFullWidth?: boolean;
  className?: string;
}

export const TextInput = forwardRef(function TextInput(
  {
    name,
    label,
    placeholder,
    defaultValue = '',
    error,
    isFullWidth,
    className
  }: TextInputProps,
  ref: Ref<HTMLInputElement>
) {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setValue(value);
  };

  return (
    <div className={[field.field, isFullWidth && field.fullWidth, className].filter(Boolean).join(" ")}>
      <label className={field.label} htmlFor={name}>{label}</label>
      <input
        id={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={field.control}
        name={name}
        onChange={handleChange}
        ref={ref}
        placeholder={placeholder}
        value={value}
      />
      {error && (
        <p id={`${name}-error`} className={field.error}>
          {error}
        </p>
      )}
    </div>
  );
});
