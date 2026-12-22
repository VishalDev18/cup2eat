import { forwardRef } from 'react';

const BASE_FIELD =
  'w-full rounded-2xl border bg-white px-4 py-3 text-sm sm:text-base text-brand-charcoal placeholder:text-brand-muted/70 transition-colors focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20';

export const Input = forwardRef(function Input(
  { label, id, error, helper, className = '', ...props },
  ref
) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-semibold text-brand-charcoal"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : helper ? `${id}-helper` : undefined}
        className={`${BASE_FIELD} ${
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-brand-brown/20'
        } ${className}`}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-700">
          {error}
        </p>
      ) : helper ? (
        <p id={`${id}-helper`} className="mt-1.5 text-xs text-brand-muted">
          {helper}
        </p>
      ) : null}
    </div>
  );
});

export const Select = forwardRef(function Select(
  { label, id, error, options = [], placeholder, className = '', ...props },
  ref
) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-semibold text-brand-charcoal"
        >
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${BASE_FIELD} ${
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-brand-brown/20'
        } ${className}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
});

export const Textarea = forwardRef(function Textarea(
  { label, id, error, rows = 4, className = '', ...props },
  ref
) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-semibold text-brand-charcoal"
        >
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${BASE_FIELD} resize-y ${
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-brand-brown/20'
        } ${className}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
});
