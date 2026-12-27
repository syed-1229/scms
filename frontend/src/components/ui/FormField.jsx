function FormField({ field, value, onChange, error }) {
  const {
    name,
    label,
    type = "text",
    required,
    options = [],
    placeholder,
    hint,
    span,
    step,
    min,
    max,
    disabled,
    loadingOptions,
  } = field;

  const wrapClass = span === 2 ? "field span-2" : "field";

  const commonProps = {
    id: name,
    name,
    required: !!required,
    disabled: disabled || (type === "select" && loadingOptions),
    className: `input${error ? " has-error" : ""}`,
  };

  return (
    <div className={wrapClass}>
      <label htmlFor={name}>
        {label}
        {required && " *"}
      </label>

      {type === "textarea" ? (
        <textarea
          {...commonProps}
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(e) => onChange(name, e.target.value)}
        />
      ) : type === "select" ? (
        <select
          {...commonProps}
          value={value ?? ""}
          onChange={(e) => onChange(name, e.target.value)}
        >
          <option value="">
            {loadingOptions ? "Loading…" : placeholder || "Select…"}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...commonProps}
          type={type}
          step={step}
          min={min}
          max={max}
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(e) => onChange(name, e.target.value)}
        />
      )}

      {hint && !error && <span className="hint">{hint}</span>}
      {error && <span className="error">{error}</span>}
    </div>
  );
}

export default FormField;
