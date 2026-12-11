import React from "react";
import { Button, Dialog, Drawer, ProgressBar } from "@rivet-kit/react";

/**
 * Props for {@link PlaygroundOverlaysPanel}.
 */
export interface PlaygroundOverlaysPanelProps {
  /** Opens the modal inspection dialog. */
  onOpenDialog: () => void;
  /** Opens the slide-out sidebar drawer. */
  onOpenDrawer: () => void;
  /** Triggers a sample toast notification of the given severity. */
  onTriggerToast: (severity: "success" | "info" | "warn" | "error") => void;
}

/**
 * Overlay and toast action triggers panel for the playground.
 */
export const PlaygroundOverlaysPanel: React.FC<PlaygroundOverlaysPanelProps> = ({
  onOpenDialog,
  onOpenDrawer,
  onTriggerToast,
}) => (
  <div className="space-y-6">
    <div>
      <span className="text-xs font-semibold text-emerald-400 block mb-2">Modal Overlays</span>
      <div className="flex flex-wrap gap-3">
        <Button
          label="Open Inspection Dialog"
          variant="primary"
          icon="eye"
          onClick={onOpenDialog}
        />
        <Button
          label="Open Sidebar Drawer"
          variant="secondary"
          icon="columns"
          onClick={onOpenDrawer}
        />
      </div>
    </div>

    <div>
      <span className="text-xs font-semibold text-emerald-400 block mb-2">
        Interactive Toast Triggers
      </span>
      <div className="grid grid-cols-2 gap-2">
        <Button
          label="Success Toast"
          variant="primary"
          size="sm"
          onClick={() => onTriggerToast("success")}
        />
        <Button
          label="Info Toast"
          variant="secondary"
          size="sm"
          onClick={() => onTriggerToast("info")}
        />
        <Button
          label="Warning Toast"
          variant="secondary"
          size="sm"
          onClick={() => onTriggerToast("warn")}
        />
        <Button
          label="Danger Toast"
          variant="contrast"
          size="sm"
          onClick={() => onTriggerToast("error")}
        />
      </div>
    </div>
  </div>
);

/**
 * Props for {@link PlaygroundOverlayModals}.
 */
export interface PlaygroundOverlayModalsProps {
  /** Whether the modal dialog is visible. */
  dialogVisible: boolean;
  /** Hides the modal dialog. */
  onHideDialog: () => void;
  /** Confirms the modal dialog action. */
  onConfirmDialog: () => void;
  /** Whether the sidebar drawer is visible. */
  drawerVisible: boolean;
  /** Hides the sidebar drawer. */
  onHideDrawer: () => void;
  /** Active cluster name displayed inside the dialog. */
  demoInput: string;
  /** Active node capacity percentage displayed inside dialog and drawer. */
  demoSlider: number;
  /** Active cloud provider displayed inside the dialog. */
  demoSelect: string;
}

/**
 * Live modal Dialog and slide-out Drawer instances controlled by the playground.
 */
export const PlaygroundOverlayModals: React.FC<PlaygroundOverlayModalsProps> = ({
  dialogVisible,
  onHideDialog,
  onConfirmDialog,
  drawerVisible,
  onHideDrawer,
  demoInput,
  demoSlider,
  demoSelect,
}) => (
  <>
    <Dialog
      visible={dialogVisible}
      onHide={onHideDialog}
      header="Cluster Node Inspection"
      footer={
        <div className="flex justify-end gap-2">
          <Button label="Close" variant="secondary" onClick={onHideDialog} />
          <Button label="Confirm Action" variant="primary" onClick={onConfirmDialog} />
        </div>
      }
    >
      <p className="text-sm text-[var(--text-main)] mb-3 leading-relaxed">
        This accessible dialog utilizes full WAI-ARIA modal semantics, background scroll locking,
        and keyboard focus management.
      </p>
      <div className="p-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs">
        <strong>Node:</strong> {demoInput} | <strong>Capacity:</strong> {demoSlider}% |{" "}
        <strong>Provider:</strong> {demoSelect.toUpperCase()}
      </div>
    </Dialog>

    <Drawer
      visible={drawerVisible}
      position="right"
      onHide={onHideDrawer}
      header="System Inspection Drawer"
    >
      <div className="p-4 space-y-4">
        <p className="text-sm text-[var(--text-main)]">
          Slide-out drawer navigation panel with smooth glassmorphism background blur and edge
          transitions.
        </p>
        <div className="space-y-2">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            Health Status
          </div>
          <ProgressBar value={demoSlider} showValue />
        </div>
        <Button
          label="Close Drawer"
          variant="secondary"
          className="w-full mt-4"
          onClick={onHideDrawer}
        />
      </div>
    </Drawer>
  </>
);
