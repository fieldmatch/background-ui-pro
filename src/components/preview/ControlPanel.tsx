import type { ControlDefinition } from "../../catalog/types";

type Props = {
  controls: ControlDefinition[];
  values: Record<string, string | number | boolean>;
  onChange: (key: string, value: string | number | boolean) => void;
};

export function ControlPanel({ controls, values, onChange }: Props) {
  if (controls.length === 0) {
    return <p className="muted">No controls are required for this preview.</p>;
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
        </label>
      ))}
    </div>
  );
}
