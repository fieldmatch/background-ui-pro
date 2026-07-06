import { useState } from "react";
import { Hexagons } from "../../library/backgrounds/local/Hexagons";
import { ControlPanel } from "../../components/preview/ControlPanel";
import { hexagonsControls } from "./controls";
import type { ControlValue } from "../../catalog/types";

export function HexagonsPreview() {
  const [values, setValues] = useState<Record<string, ControlValue>>(
    Object.fromEntries(hexagonsControls.map((control) => [control.key, control.defaultValue])),
  );

  return (
    <div className="preview-stack">
      <div className="stage stage-large" data-preview-container="true">
        <Hexagons
          bgColor={String(values.bgColor)}
          hexBorderColor={String(values.hexBorderColor)}
          hexSize={Number(values.hexSize)}
          borderWidth={Number(values.borderWidth)}
          hoverEffect={Boolean(values.hoverEffect)}
          borderGlowEffect={Boolean(values.borderGlowEffect)}
          beamEffect={Boolean(values.beamEffect)}
          beamSpeed={Number(values.beamSpeed)}
          beamSpawnProbability={Number(values.beamSpawnProbability)}
          overlay={Boolean(values.overlay)}
        />
      </div>
      <ControlPanel
        controls={hexagonsControls}
        values={values}
        onChange={(key, value) => setValues((current) => ({ ...current, [key]: value }))}
      />
    </div>
  );
}
