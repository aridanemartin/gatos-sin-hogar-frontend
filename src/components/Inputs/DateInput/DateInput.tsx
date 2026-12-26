import { forwardRef, useState, type Ref, type ChangeEvent, useEffect } from 'react';
import field from '../field.module.css';

interface DateInputProps {
  name: string;
  label: string;
  defaultValue?: string;
  error?: boolean;
  className?: string;
}

export const DateInput = forwardRef(function DateInput(
  { name, label, defaultValue = '', error = false, className }: DateInputProps,
  ref: Ref<HTMLInputElement>
) {
  const [value, setValue] = useState(defaultValue);
  const [maxDate, setMaxDate] = useState('');

  useEffect(() => {
    setValue(defaultValue.split('T')[0]);
    const today = new Date().toISOString().split('T')[0];
    setMaxDate(today);
  }, [defaultValue]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    event.preventDefault();
    setValue(value);
  };

  return (
    <div className={[field.field, className].filter(Boolean).join(" ")}>
      <label className={field.label} htmlFor={name}>{label}</label>
      <input
        id={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={field.control}
        name={name}
        onChange={handleChange}
        type="date"
        ref={ref}
        value={value}
        max={maxDate}
      />
      {error && (
        <p id={`${name}-error`} className={field.error}>
          Inserte una fecha
        </p>
      )}
    </div>
  );
});
