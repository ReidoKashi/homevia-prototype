import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}
export function FormField({ label, error, ...props }: FieldProps) {
  return (
    <label className="field">
      <span>
        {label}
        {props.required && <b aria-hidden="true"> *</b>}
      </span>
      <input {...props} aria-invalid={Boolean(error)} />
      {error && <small className="field-error">{error}</small>}
    </label>
  )
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
}
export function TextAreaField({ label, ...props }: TextAreaProps) {
  return (
    <label className="field field-wide">
      <span>
        {label}
        {props.required && <b aria-hidden="true"> *</b>}
      </span>
      <textarea {...props} />
    </label>
  )
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  options: string[]
}
export function SelectField({ label, options, ...props }: SelectProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <select {...props}>
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}
