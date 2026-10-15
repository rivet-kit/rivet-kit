import React from "react";
import { Badge, HfIcon } from "@rivet-kit/react";
import { mdiRocketLaunch, mdiDatabase } from "../data/features";

export const IconBrowserSection: React.FC = () => {
  return (
    <section id="icons" className="container py-16">
      <div className="text-center mb-12">
        <Badge value="Universal Extensibility" severity="success" size="sm" className="mb-3" />
        <h2 className="text-3xl font-bold mb-4">
          Zero-Friction External Icons: Pictogrammers & Beyond
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
          Drop in SVG paths from{" "}
          <a
            href="https://pictogrammers.com/"
            target="_blank"
            rel="noreferrer"
            className="text-emerald-400 underline"
          >
            Pictogrammers
          </a>{" "}
          (@mdi/js), FontAwesome, or Lucide directly. No wrapper fatigue, zero runtime overhead.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {/* 1. Direct SVG Path */}
        <div className="glass-panel p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <HfIcon path={mdiRocketLaunch} size={28} />
              </div>
              <div>
                <h4 className="font-bold text-white">Direct SVG Path Prop</h4>
                <span className="text-xs text-emerald-400/80">
                  import &#123; mdiRocketLaunch &#125; from '@mdi/js'
                </span>
              </div>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mb-4 leading-relaxed">
              Pass raw SVG path strings from Pictogrammers or any icon set directly to{" "}
              <code>&lt;HfIcon path=&#123;...&#125; /&gt;</code>.
            </p>
          </div>
          <pre className="rk-code-snippet text-[11px]">
            {`<HfIcon
  path={mdiRocketLaunch}
  size={28}
  className="text-emerald-400"
/>`}
          </pre>
        </div>

        {/* 2. Global Icon Registration */}
        <div className="glass-panel p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                <HfIcon name="mdi:lightning" size={28} />
              </div>
              <div>
                <h4 className="font-bold text-white">Global Icon Registry</h4>
                <span className="text-xs text-amber-400/80">
                  registerIcons(&#123; 'mdi:lightning': ... &#125;)
                </span>
              </div>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mb-4 leading-relaxed">
              Register icons once in your entry point. All components across React, Vue 3, Astro,
              Svelte, and Solid resolve them automatically.
            </p>
          </div>
          <pre className="rk-code-snippet text-[11px]">
            {`registerIcons({
  'mdi:lightning': mdiLightningBolt
});

<HfIcon name="mdi:lightning" size={28} />`}
          </pre>
        </div>

        {/* 3. Automatic Path Detection & Custom ViewBox */}
        <div className="glass-panel p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
                <HfIcon name={mdiDatabase} size={28} />
              </div>
              <div>
                <h4 className="font-bold text-white">Auto Path Detection</h4>
                <span className="text-xs text-sky-400/80">&lt;HfIcon name="M12,3C7..." /&gt;</span>
              </div>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mb-4 leading-relaxed">
              Pass any SVG path string to <code>name</code> or <code>path</code>; Rivet Kit
              automatically detects the path and renders flawlessly.
            </p>
          </div>
          <pre className="rk-code-snippet text-[11px]">
            {`<HfIcon
  name={mdiDatabase}
  viewBox="0 0 24 24"
  size={28}
/>`}
          </pre>
        </div>
      </div>

      {/* Live Interactive Icon Tester */}
      <div className="glass-panel max-w-5xl mx-auto mt-8 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h4 className="font-bold text-white text-base">Live Pictogrammers Icon Palette</h4>
            <p className="text-xs text-[var(--text-secondary)]">
              Click an icon to preview direct rendering and registration across all 5 frameworks
            </p>
          </div>
          <Badge value="5 Frameworks Ready" severity="success" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3 hover:border-emerald-500/40 transition">
            <HfIcon name="mdi:rocket" size={24} className="text-emerald-400" />
            <div>
              <div className="text-xs font-bold text-white">mdi:rocket</div>
              <div className="text-[10px] text-slate-400">Pictogrammers MDI</div>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3 hover:border-emerald-500/40 transition">
            <HfIcon name="mdi:account" size={24} className="text-sky-400" />
            <div>
              <div className="text-xs font-bold text-white">mdi:account</div>
              <div className="text-[10px] text-slate-400">Pictogrammers MDI</div>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3 hover:border-emerald-500/40 transition">
            <HfIcon name="mdi:lightning" size={24} className="text-amber-400" />
            <div>
              <div className="text-xs font-bold text-white">mdi:lightning</div>
              <div className="text-[10px] text-slate-400">Pictogrammers MDI</div>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3 hover:border-emerald-500/40 transition">
            <HfIcon name="mdi:database" size={24} className="text-purple-400" />
            <div>
              <div className="text-xs font-bold text-white">mdi:database</div>
              <div className="text-[10px] text-slate-400">Pictogrammers MDI</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
