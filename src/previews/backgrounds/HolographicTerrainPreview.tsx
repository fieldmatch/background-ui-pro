import { useState } from "react";
import { HolographicTerrain } from "../../library/backgrounds/local/HolographicTerrain";
import { ControlPanel } from "../../components/preview/ControlPanel";
import { holographicControls } from "./controls";
import type { ControlValue } from "../../catalog/types";

export function HolographicTerrainPreview() {
  const [values, setValues] = useState<Record<string, ControlValue>>(
    Object.fromEntries(holographicControls.map((control) => [control.key, control.defaultValue])),
  );

  return (
    <div className="preview-stack">
      <div className="stage stage-large" data-preview-container="true">
        <HolographicTerrain
          lineColor={String(values.lineColor)}
          bgColor={String(values.bgColor)}
          waveAmplitude={Number(values.waveAmplitude)}
          waveFrequency={Number(values.waveFrequency)}
          waveSpeed={Number(values.waveSpeed)}
          bumpStrength={Number(values.bumpStrength)}
          gridSegments={Number(values.gridSegments)}
          opacity={Number(values.opacity)}
          fog={Boolean(values.fog)}
        />
      </div>
      <ControlPanel
        controls={holographicControls}
        values={values}
        onChange={(key, value) => setValues((current) => ({ ...current, [key]: value }))}
      />
    </div>
  );
}
