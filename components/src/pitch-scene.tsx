import * as React from "react";
import { Icon } from "./icons";
import {
  PITCH_H,
  PITCH_LOST,
  PITCH_PLAYERS,
  PITCH_ROLE_LABELS,
  PITCH_ROLES,
  PITCH_SHAPES,
  PITCH_TRAIL,
  PITCH_W,
  pitchPlace,
  type PitchRole,
  type PitchShape,
} from "./pitch-scene-data";

export type { PitchRole } from "./pitch-scene-data";

const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(" ");

export interface PitchSceneProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Názvy rolí pod značkami (skryté, keď je obrázok užší ako 560 px). */
  labels?: boolean;
  /** Návštevník mimo štadióna so stopou von z brány – stránka 404. */
  lost?: boolean;
  /** Štadión otočený na výšku (mobil, slajd na výšku). */
  portrait?: boolean;
  /** Vlastné názvy rolí, napr. preklad; chýbajúce ostanú slovenské. */
  roleLabels?: Partial<Record<PitchRole, string>>;
  /** Popis pri návštevníkovi (`lost` + `labels`), predvolené „Vy“. */
  lostLabel?: string;
}

function Shape({ shape }: { shape: PitchShape }) {
  return React.createElement(shape.tag, { className: `sfz-pitch__${shape.part}`, ...shape.attrs });
}

/**
 * Ihrisko na štadióne s rolami klubu okolo (schválený návrh „Ihrisko – pozadie a 404“, 29. 11. 2026).
 * Čistá dekorácia: skrytá pred asistenčnými technológiami, kreslená len tokenmi, takže sa riadi témou.
 */
export function PitchScene({
  labels = false,
  lost = false,
  portrait = false,
  roleLabels,
  lostLabel = "Vy",
  className,
  ...rest
}: PitchSceneProps) {
  const names = { ...PITCH_ROLE_LABELS, ...roleLabels };
  return (
    <div className={cx("sfz-pitch", className)} aria-hidden="true" {...rest}>
      <svg viewBox={portrait ? `0 0 ${PITCH_H} ${PITCH_W}` : `0 0 ${PITCH_W} ${PITCH_H}`} focusable="false">
        <g transform={portrait ? `translate(${PITCH_H} 0) rotate(90)` : undefined}>
          {PITCH_SHAPES.map((s, i) => (
            <Shape key={i} shape={s} />
          ))}
          {lost && <Shape shape={PITCH_TRAIL} />}
        </g>
      </svg>
      {PITCH_PLAYERS.map(([x, y, n]) => (
        <span key={n} className="sfz-pitch__mark sfz-pitch__mark--player" style={pitchPlace(x, y, portrait)}>
          <span className="sfz-pitch__number">{n}</span>
        </span>
      ))}
      {PITCH_ROLES.map((r) => (
        <span key={r.key} className="sfz-pitch__mark sfz-pitch__mark--role" style={pitchPlace(r.x, r.y, portrait)}>
          <Icon name={r.icon} />
          {labels && <span className="sfz-pitch__label">{names[r.key]}</span>}
        </span>
      ))}
      {lost && (
        <span className="sfz-pitch__mark sfz-pitch__mark--lost" style={pitchPlace(PITCH_LOST.x, PITCH_LOST.y, portrait)}>
          ?{labels && <span className="sfz-pitch__label sfz-pitch__label--lost">{lostLabel}</span>}
        </span>
      )}
    </div>
  );
}
