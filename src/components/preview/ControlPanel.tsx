import type { ControlDefinition, ControlValue } from "../../catalog/types";

type Props = {
  controls: ControlDefinition[];
  values: Record<string, ControlValue>;
  onChange: (key: string, value: ControlValue) => void;
};

export function ControlPanel({ controls, values, onChange }: Props) {
  if (controls.length === 0) {
    return (
      <div className="control-grid">
        <p className="muted">No component-specific controls are defined for this preview.</p>
      </div>
    );
  }

  return (
    <div className="control-grid">
      {controls.map((control) => (
        <label className="control-field" key={control.key}>
          <span>{control.label}</span>
          {control.kind === "range" && (
            <>
              <input
                type="range"
                min={control.min}
                max={control.max}
                step={control.step}
                value={Number(values[control.key] ?? control.defaultValue)}
                onChange={(event) =>
                  onChange(control.key, Number(event.currentTarget.value))
                }
              />
              <output>{values[control.key] ?? control.defaultValue}</output>
            </>
          )}
          {control.kind === "color" && (
            <input
              type="color"
              value={String(values[control.key] ?? control.defaultValue)}
              onChange={(event) => onChange(control.key, event.currentTarget.value)}
            />
          )}
          {control.kind === "toggle" && (
            <input
              type="checkbox"
              checked={Boolean(values[control.key] ?? control.defaultValue)}
              onChange={(event) => onChange(control.key, event.currentTarget.checked)}
            />
          )}
          {control.kind === "text" && (
            <input
              className="text-control"
              type="text"
              value={String(values[control.key] ?? control.defaultValue)}
              onChange={(event) => onChange(control.key, event.currentTarget.value)}
            />
          )}
          {control.kind === "select" && (
            <select
              className="text-control"
              value={String(values[control.key] ?? control.defaultValue)}
              onChange={(event) => onChange(control.key, event.currentTarget.value)}
            >
              {control.options.map((option) => {
                const value = typeof option === "string" ? option : option.value;
                const label = typeof option === "string" ? option : option.label;
                return (
                  <option key={value} value={value}>
                    {label}
                  </option>
                );
              })}
            </select>
          )}
          {control.kind === "colorArray" && (
            <ColorArrayControl control={control} value={values[control.key]} onChange={onChange} />
          )}
        </label>
      ))}
    </div>
  );
}

function ColorArrayControl({
  control,
  value,
  onChange,
}: {
  control: Extract<ControlDefinition, { kind: "colorArray" }>;
  value: ControlValue | undefined;
  onChange: (key: string, value: ControlValue) => void;
}) {
  const colors = Array.isArray(value) ? value : control.defaultValue;

  return (
    <div className="color-array-control">
      {colors.map((color, index) => (
        <input
          aria-label={`${control.label} ${index + 1}`}
          key={`${control.key}-${index}`}
          type="color"
          value={color}
          onChange={(event) => {
            const next = [...colors];
            next[index] = event.currentTarget.value;
            onChange(control.key, next);
          }}
        />
      ))}
    </div>
  );
}
