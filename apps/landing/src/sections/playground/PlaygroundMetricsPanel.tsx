import React from "react";
import { Button, Chip, Knob, ProgressBar, StatsCard } from "@rivet-kit/react";

/**
 * Props for {@link PlaygroundMetricsPanel}.
 */
export interface PlaygroundMetricsPanelProps {
  /** Current cluster load / storage allocation percentage. */
  demoSlider: number;
  /** Current reliability SLA star rating (1–5). */
  demoRating: number;
  /** Whether the removable "Encrypted" chip is currently visible. */
  showEncryptedChip: boolean;
  /** Removes the "Encrypted" chip. */
  onRemoveEncryptedChip: () => void;
  /** Restores the "Encrypted" chip after dismissal. */
  onRestoreEncryptedChip: () => void;
}

/**
 * Real-time telemetry, gauges, and removable chips panel for the playground.
 */
export const PlaygroundMetricsPanel: React.FC<PlaygroundMetricsPanelProps> = ({
  demoSlider,
  demoRating,
  showEncryptedChip,
  onRemoveEncryptedChip,
  onRestoreEncryptedChip,
}) => (
  <div className="space-y-6">
    <div className="grid grid-cols-2 gap-4">
      <StatsCard label="Nodes Online" value="128 / 128" icon="shield" color="green" highlight />
      <StatsCard
        label="Load Average"
        value={`${demoSlider}%`}
        icon="slidersHorizontal"
        color="amber"
      />
    </div>

    <div>
      <div className="flex justify-between text-xs mb-1.5 font-semibold text-[var(--text-secondary)]">
        <span>Storage Allocation</span>
        <span>{demoSlider}%</span>
      </div>
      <ProgressBar value={demoSlider} showValue />
    </div>

    <div className="flex items-center justify-around p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="text-center">
        <Knob value={demoSlider} size={84} />
        <div className="text-xs text-[var(--text-muted)] mt-1 font-semibold">Cluster CPU</div>
      </div>
      <div className="text-center">
        <Knob value={demoRating * 20} size={84} />
        <div className="text-xs text-[var(--text-muted)] mt-1 font-semibold">Uptime Metric</div>
      </div>
    </div>

    <div className="flex flex-wrap items-center gap-2 pt-1">
      <Chip label="High Throughput" />
      <Chip label="Multi-Region" />
      {showEncryptedChip ? (
        <Chip label="Encrypted" removable onRemove={onRemoveEncryptedChip} />
      ) : (
        <Button
          label="Restore Encrypted Chip"
          variant="secondary"
          size="sm"
          onClick={onRestoreEncryptedChip}
        />
      )}
    </div>
  </div>
);
