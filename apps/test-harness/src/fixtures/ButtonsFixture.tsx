import React from "react";
import { Button } from "@rivet-kit/react";
import type { ComponentSeverity } from "@rivet-kit/core";

const severities: ComponentSeverity[] = [
  "primary",
  "secondary",
  "success",
  "info",
  "warn",
  "danger",
  "contrast",
];

export const ButtonsFixture: React.FC = () => {
  return (
    <div id="fixture-buttons" className="flex flex-col gap-8 p-6">
      <h2 className="text-2xl font-bold">Buttons Fixture</h2>

      <section>
        <h3 className="text-lg font-semibold mb-3">All Severities</h3>
        <div className="flex flex-wrap gap-3">
          {severities.map((sev) => (
            <Button key={sev} severity={sev} label={sev} data-testid={`button-${sev}`} />
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Sizes</h3>
        <div className="flex items-center gap-3">
          <Button size="sm" label="Small" data-testid="button-sm" />
          <Button size="md" label="Medium" data-testid="button-md" />
          <Button size="lg" label="Large" data-testid="button-lg" />
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Variants & Modifiers</h3>
        <div className="flex flex-wrap gap-3">
          <Button variant="solid" label="Solid" />
          <Button variant="outlined" label="Outlined" />
          <Button variant="ghost" label="Ghost" />
          <Button variant="link" label="Link" />
          <Button rounded label="Rounded" />
          <Button text label="Text Only" />
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">States & Icons</h3>
        <div className="flex flex-wrap gap-3">
          <Button disabled label="Disabled" data-testid="button-disabled" />
          <Button loading label="Loading" data-testid="button-loading" />
          <Button icon="check" label="With Icon" data-testid="button-icon" />
        </div>
      </section>
    </div>
  );
};
