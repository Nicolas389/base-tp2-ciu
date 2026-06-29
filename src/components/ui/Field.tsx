import React from "react";

interface FieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  icon?: React.ReactNode;
  suffix?: React.ReactNode;
  required?: boolean;
}

export function Field({
  label, type = "text", placeholder, value, onChange,
  error, icon, suffix, required,
}: FieldProps) {
  return (
    <div className="as-field">
      <label className="as-label">
        {label} {required && <span style={{ color: "var(--as-error)" }}>*</span>}
      </label>
      <div className={`as-input-wrap ${error ? "as-input-wrap--error" : ""}`}>
        {icon && <span className="as-input-icon">{icon}</span>}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="as-input"
        />
        {suffix}
      </div>
      {error && (
        <p className="as-field-error">
          <span style={{ fontSize: 12 }}>⚠</span> {error}
        </p>
      )}
    </div>
  );
}
