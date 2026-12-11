import React from "react";
import { InputText, Password, Select, ToggleSwitch, Slider, Rating } from "@rivet-kit/react";

/**
 * Props for {@link PlaygroundFormsPanel}.
 */
export interface PlaygroundFormsPanelProps {
  /** Current cluster name text input value. */
  demoInput: string;
  /** Updates the cluster name value. */
  setDemoInput: (val: string) => void;
  /** Current security passphrase value. */
  passwordValue: string;
  /** Updates the security passphrase value. */
  setPasswordValue: (val: string) => void;
  /** Selected cloud provider identifier. */
  demoSelect: string;
  /** Updates the selected cloud provider. */
  setDemoSelect: (val: string) => void;
  /** High-availability replication toggle state. */
  demoSwitch: boolean;
  /** Updates the HA replication toggle state. */
  setDemoSwitch: (val: boolean) => void;
  /** Node capacity percentage slider value. */
  demoSlider: number;
  /** Updates the node capacity slider value. */
  setDemoSlider: (val: number) => void;
  /** Reliability SLA star rating value. */
  demoRating: number;
  /** Updates the reliability SLA star rating. */
  setDemoRating: (val: number) => void;
}

/**
 * Interactive form controls panel for the landing page playground.
 */
export const PlaygroundFormsPanel: React.FC<PlaygroundFormsPanelProps> = ({
  demoInput,
  setDemoInput,
  passwordValue,
  setPasswordValue,
  demoSelect,
  setDemoSelect,
  demoSwitch,
  setDemoSwitch,
  demoSlider,
  setDemoSlider,
  demoRating,
  setDemoRating,
}) => (
  <div className="space-y-4">
    <div>
      <label className="block text-xs font-semibold text-emerald-400 mb-1">Cluster Name</label>
      <InputText
        value={demoInput}
        onChange={(e) => setDemoInput(e.target.value)}
        placeholder="Enter cluster name"
      />
    </div>

    <div>
      <label className="block text-xs font-semibold text-emerald-400 mb-1">
        Security Passphrase (Mask Toggle)
      </label>
      <Password
        value={passwordValue}
        onChange={(e) => setPasswordValue(e.target.value)}
        placeholder="Enter secure key"
      />
    </div>

    <div>
      <label className="block text-xs font-semibold text-emerald-400 mb-1">
        Cloud Infrastructure Provider
      </label>
      <Select
        value={demoSelect}
        onChange={(val) => setDemoSelect(String(val))}
        options={[
          { label: "Amazon Web Services (AWS)", value: "aws" },
          { label: "Google Cloud Platform (GCP)", value: "gcp" },
          { label: "Microsoft Azure", value: "azure" },
        ]}
      />
    </div>

    <div className="flex items-center justify-between pt-1">
      <span className="text-sm font-medium text-[var(--text-primary)]">
        High Availability Replication
      </span>
      <ToggleSwitch checked={demoSwitch} onChange={setDemoSwitch} />
    </div>

    <div className="pt-2">
      <div className="flex justify-between text-xs mb-1">
        <span className="font-semibold text-emerald-400">Node Capacity Target</span>
        <span className="font-bold text-[var(--text-primary)]">{demoSlider}%</span>
      </div>
      <Slider value={demoSlider} onChange={setDemoSlider} min={10} max={100} />
    </div>

    <div className="flex items-center justify-between pt-1">
      <span className="text-sm font-medium text-[var(--text-primary)]">Reliability SLA Score</span>
      <Rating value={demoRating} onChange={setDemoRating} />
    </div>
  </div>
);
