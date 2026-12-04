import { useState } from 'react';

export default function PasswordInput({
  id,
  label,
  error = '',
  helperText = '',
  className = '',
  required = false,
  ...props
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-label-md text-on-surface mb-1.5">
          {label}
          {required && <span className="text-primary-container ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
          className={`w-full rounded-lg bg-surface-container-low border px-3.5 py-2.5 pr-11 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 transition-colors disabled:opacity-50 ${
            error
              ? 'border-rf-danger focus:border-rf-danger focus:ring-rf-danger'
              : 'border-outline-variant focus:border-primary-container focus:ring-primary-container'
          }`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-0 px-3 flex items-center text-on-surface-variant hover:text-on-surface focus:outline-none"
        >
          <span className="material-symbols-outlined text-[20px]">
            {visible ? 'visibility_off' : 'visibility'}
          </span>
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-body-sm text-rf-danger">
          {error}
        </p>
      )}
      {!error && helperText && (
        <p id={`${id}-helper`} className="mt-1.5 text-body-sm text-on-surface-variant">
          {helperText}
        </p>
      )}
    </div>
  );
}
