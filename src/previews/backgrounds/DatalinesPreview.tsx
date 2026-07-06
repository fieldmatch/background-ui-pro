import { useState } from "react";
import { DatalinesWithGrid } from "../../library/backgrounds/local/DatalinesWithGrid";
import { ControlPanel } from "../../components/preview/ControlPanel";
import { datalinesControls } from "./controls";
import type { ControlValue } from "../../catalog/types";

export function DatalinesPreview() {
  const [values, setValues] = useState<Record<string, ControlValue>>(
    Object.fromEntries(datalinesControls.map((control) => [control.key, control.defaultValue])),
  );

  return (
    <div className="preview-stack">
      <div className="stage stage-large" data-preview-container="true">
        <DatalinesWithGrid
          lineColor={String(values.lineColor)}
          shadowColor={String(values.lineColor)}
          bgColor={String(values.bgColor)}
          bgGridColor={String(values.bgGridColor)}
          cellSize={Number(values.cellSize)}
          maxLines={Number(values.maxLines)}
          baseSpeed={Number(values.baseSpeed)}
          lineLength={Number(values.lineLength)}
          spawnProbability={Number(values.spawnProbability)}
          overlay={Boolean(values.overlay)}
        />
      </div>
      <ControlPanel
        controls={datalinesControls}
        values={values}
        onChange={(key, value) => setValues((current) => ({ ...current, [key]: value }))}
      />
    </div>
  );
}
