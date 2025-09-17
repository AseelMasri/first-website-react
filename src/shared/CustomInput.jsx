// shared/CustomInput.jsx
import React from "react";

export default function CustomInput({
  label,
  name,
  id,
  type = "text",
  value,
  onChange,
  textarea = false,
  rows = 4,
  error,
  inputClass = "",
  labelClass = "",
  ...rest
}) {
  const inputId = id || name;
  const errorId = error ? `${inputId}-error` : undefined;

  const controlClass = `form-control ${error ? "is-invalid" : ""} ${inputClass}`.trim();

  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={inputId} className={`form-label ${labelClass}`}>
          {label}
        </label>
      )}

      {textarea ? (
        <textarea
          id={inputId}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          className={controlClass}
          aria-invalid={!!error || undefined}
          aria-describedby={errorId}
          {...rest}
        />
      ) : (
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className={controlClass}
          aria-invalid={!!error || undefined}
          aria-describedby={errorId}
          {...rest}
        />
      )}
      {error && (
        <div id={errorId} className="small text-danger mt-1">
          {error}
        </div>
      )}
    </div>
  );
}