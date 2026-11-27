import type { ReactNode } from 'react';
import { Label } from './Typography';
import styles from './FormControls.module.css';

/* ---------- TextField: labelled input or textarea ---------- */

interface TextFieldProps {
  label: ReactNode;
  value: string;
  onChange: (value: string) => void;
  /** Needed to focus the field and link its error message. */
  id?: string;
  type?: 'text' | 'date' | 'time' | 'tel';
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  min?: string;
  max?: string;
  step?: number;
  required?: boolean;
  /** Validation message shown under the field; also marks it invalid. */
  error?: string;
}

export function TextField({
  label,
  value,
  onChange,
  id,
  type = 'text',
  placeholder,
  multiline,
  rows = 3,
  min,
  max,
  step,
  required,
  error,
}: TextFieldProps) {
  const errorId = id && error ? `${id}-error` : undefined;
  const shared = {
    id,
    value,
    placeholder,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': errorId,
  };
  return (
    <label className={styles.field}>
      <Label>{label}</Label>
      {multiline ? (
        <textarea
          {...shared}
          rows={rows}
          onChange={(e) => onChange(e.target.value)}
          className={[styles.input, styles.textarea, error && styles.invalid].filter(Boolean).join(' ')}
        />
      ) : (
        <input
          {...shared}
          type={type}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(e.target.value)}
          className={[styles.input, error && styles.invalid].filter(Boolean).join(' ')}
        />
      )}
      {error && (
        <span id={errorId} className={styles.error}>
          {error}
        </span>
      )}
    </label>
  );
}

/* ---------- ChipToggle: selectable chip (guests, time slots) ---------- */

interface ChipToggleProps {
  pressed: boolean;
  onClick: () => void;
  /** `apricot` = guest quick-picks, `dark` = time slots. */
  tone?: 'apricot' | 'dark';
  children: ReactNode;
}

export function ChipToggle({ pressed, onClick, tone = 'apricot', children }: ChipToggleProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={[styles.chip, styles[`chip_${tone}`], pressed && styles.on].filter(Boolean).join(' ')}
    >
      {children}
    </button>
  );
}

