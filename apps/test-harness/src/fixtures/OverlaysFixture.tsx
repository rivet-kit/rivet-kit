import React, { useState } from "react";
import { Button, Dialog, Drawer, Toast, toastStore } from "@rivet-kit/react";

export const OverlaysFixture: React.FC = () => {
  const [dialogVisible, setDialogVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);

  const showToast = (severity: "success" | "warn" | "error" | "info") => {
    toastStore.add({
      severity,
      summary: `${severity.toUpperCase()} Notification`,
      detail: "This is an automated test toast message.",
      life: 3000,
    });
  };

  return (
    <div id="fixture-overlays" className="flex flex-col gap-8 p-6">
      <h2 className="text-2xl font-bold">Overlays Fixture</h2>

      <section className="flex flex-wrap gap-4">
        <Button
          label="Open Dialog"
          onClick={() => setDialogVisible(true)}
          data-testid="open-dialog-btn"
        />

        <Button
          label="Open Drawer"
          severity="secondary"
          onClick={() => setDrawerVisible(true)}
          data-testid="open-drawer-btn"
        />
      </section>

      <section className="flex flex-col gap-3">
        <h3 className="text-lg font-semibold">Toast Triggers</h3>
        <div className="flex flex-wrap gap-3">
          <Button
            severity="success"
            label="Success Toast"
            onClick={() => showToast("success")}
            data-testid="toast-success-btn"
          />
          <Button
            severity="warn"
            label="Warning Toast"
            onClick={() => showToast("warn")}
            data-testid="toast-warn-btn"
          />
          <Button
            severity="danger"
            label="Error Toast"
            onClick={() => showToast("error")}
            data-testid="toast-error-btn"
          />
          <Button
            severity="info"
            label="Info Toast"
            onClick={() => showToast("info")}
            data-testid="toast-info-btn"
          />
        </div>
      </section>

      <Dialog
        visible={dialogVisible}
        onHide={() => setDialogVisible(false)}
        header="Interactive Dialog"
        footer={
          <div className="flex justify-end gap-2">
            <Button
              label="Close"
              text
              onClick={() => setDialogVisible(false)}
              data-testid="dialog-close-btn"
            />
          </div>
        }
      >
        <p className="text-sm">This is the dialog modal body content with interactive controls.</p>
      </Dialog>

      <Drawer
        visible={drawerVisible}
        onHide={() => setDrawerVisible(false)}
        position="right"
        header="Interactive Drawer"
      >
        <div className="p-4 flex flex-col gap-3">
          <p className="text-sm">Drawer slide-out panel content.</p>
          <Button
            label="Close Drawer"
            text
            onClick={() => setDrawerVisible(false)}
            data-testid="drawer-close-btn"
          />
        </div>
      </Drawer>

      <Toast position="top-right" />
    </div>
  );
};
