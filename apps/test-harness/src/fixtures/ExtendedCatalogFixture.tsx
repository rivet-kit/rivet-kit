import React, { useState } from "react";
import {
  AppFooter,
  AppNavbar,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Carousel,
  Chip,
  DataView,
  Divider,
  Drawer,
  Fieldset,
  FloatLabel,
  HfIcon,
  Image,
  InlineMessage,
  InputText,
  Knob,
  Menu,
  Message,
  Paginator,
  Panel,
  PremiumBadge,
  ProgressBar,
  ProgressSpinner,
  Rating,
  Skeleton,
  StatsCard,
  Steps,
  Timeline,
  Toast,
  Toolbar,
  useToast,
} from "@rivet-kit/react";

/**
 * Real-browser E2E + Axe WCAG 2.1 AA fixture exercising the 31 components
 * not covered by the original 5 fixtures, ensuring 100% of all 48 React
 * components are verified in Chromium.
 */
export const ExtendedCatalogFixture: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [chipVisible, setChipVisible] = useState(true);
  const [rating, setRating] = useState(4);
  const [first, setFirst] = useState(0);
  const [floatText, setFloatText] = useState("Rivet Kit");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const toast = useToast();

  return (
    <div className="p-6 space-y-8" data-testid="extended-catalog-fixture">
      <Toast />

      <section aria-label="Navigation Components">
        <h1 className="text-2xl font-bold mb-4">Extended Component Catalog</h1>
        <AppNavbar
          brandName="Rivet Ops"
          homeTo="/"
          locale="en"
          localeOptions={[
            { label: "English", value: "en" },
            { label: "Deutsch", value: "de" },
          ]}
          localeAriaLabel="Select language"
          themeIcon="moon"
          themeLabel="Switch theme"
          menuOpenLabel="Open menu"
          menuCloseLabel="Close menu"
        />
        <div className="mt-4">
          <Breadcrumb
            model={[
              { label: "Home", url: "#home" },
              { label: "Catalog", url: "#catalog" },
              { label: "Extended" },
            ]}
          />
        </div>
        <div className="mt-4">
          <Steps
            activeIndex={1}
            model={[{ label: "Configure" }, { label: "Verify" }, { label: "Deploy" }]}
          />
        </div>
        <div className="mt-4">
          <Toolbar
            start={<span className="font-medium">Toolbar Start</span>}
            end={
              <Button
                size="sm"
                label="Open Drawer"
                data-testid="open-drawer-btn"
                onClick={() => setDrawerOpen(true)}
              />
            }
          />
        </div>
        <div className="mt-4">
          <Menu
            model={[
              { label: "Overview", icon: "home" },
              { label: "Settings", icon: "cog" },
            ]}
          />
        </div>
      </section>

      <Divider />

      <section aria-label="Display & Data Components" className="space-y-4">
        <div className="flex flex-wrap items-center gap-4">
          <Avatar label="RK" />
          <Badge value="48" severity="success" />
          <PremiumBadge label="PRO" />
          <HfIcon name="check" size={20} />
          {chipVisible && (
            <Chip label="Removable Tag" removable onRemove={() => setChipVisible(false)} />
          )}
          <Rating value={rating} onChange={setRating} />
          <Knob value={72} readonly />
          <ProgressSpinner />
        </div>

        <ProgressBar value={64} />
        <Skeleton width="240px" height="1.25rem" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <StatsCard label="Components" value="48" icon="check" color="green" highlight />
          <Card title="Telemetry Card" subtitle="Live metrics">
            <p>All subsystems operating within nominal thresholds.</p>
          </Card>
        </div>

        <Panel header="Collapsible Panel" toggleable>
          <p>Panel body content rendered cleanly.</p>
        </Panel>

        <Fieldset legend="Configuration Fieldset" toggleable>
          <FloatLabel>
            <InputText
              id="extended-float-input"
              value={floatText}
              onChange={(v) => setFloatText(String(v))}
            />
            <label htmlFor="extended-float-input">Project Name</label>
          </FloatLabel>
        </Fieldset>

        <DataView
          value={[
            { id: 1, title: "Edge Node A" },
            { id: 2, title: "Edge Node B" },
          ]}
          itemTemplate={(item) => <div>{(item as { title: string }).title}</div>}
        />

        <Carousel
          value={[
            { id: 1, label: "Slide 1" },
            { id: 2, label: "Slide 2" },
          ]}
          itemTemplate={(item) => <div>{(item as { label: string }).label}</div>}
        />

        <Timeline
          value={[
            { status: "Created", date: "09:00" },
            { status: "Verified", date: "09:15" },
          ]}
        />

        <Image
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Crect width='64' height='64' fill='%232a6b3c'/%3E%3C/svg%3E"
          alt="Rivet Kit sample tile"
          width="64"
          height="64"
        />

        <Paginator
          first={first}
          rows={10}
          totalRecords={30}
          onPageChange={(e) => setFirst(e.first)}
        />
      </section>

      <Divider />

      <section aria-label="Feedback Components" className="space-y-4">
        <Message severity="info">All 48 components are live in this harness.</Message>
        <InlineMessage severity="success">WCAG 2.1 AA verified</InlineMessage>
        <Button
          size="sm"
          label="Show Toast"
          data-testid="show-toast-btn"
          onClick={() =>
            toast.add({ severity: "success", summary: "Saved", detail: "Changes persisted" })
          }
        />
      </section>

      <Drawer visible={drawerOpen} header="Inspection Drawer" onHide={() => setDrawerOpen(false)}>
        <p>Drawer content is accessible and keyboard-dismissible.</p>
      </Drawer>

      <AppFooter
        appName="Rivet Kit"
        tagline="Universal UI Components"
        columns={[
          {
            title: "Resources",
            links: [{ label: "Documentation", to: "#docs", onSelect: () => {} }],
          },
        ]}
        newsletterTitle="Updates"
        newsletterPlaceholder="you@example.com"
        newsletterCta="Subscribe"
        newsletterSubmittingLabel="Subscribing..."
        newsletterEmail={newsletterEmail}
        onUpdateNewsletterEmail={setNewsletterEmail}
        copyrightText="© Rivet Kit"
        socialInstagramLabel="Instagram"
        socialGithubLabel="GitHub"
        appVersion="0.4.1"
      />
    </div>
  );
};
