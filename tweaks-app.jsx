// Tweaks app — theme switcher for the Rhodes Hills deck.
// Mounted into a fixed-position root injected at the end of <body>.

const RH_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "institutional",
  "density": "regular",
  "accent": "#A8492A"
}/*EDITMODE-END*/;

const RH_ACCENT_OPTIONS = [
  "#A8492A",  // sandstone (default)
  "#8C3A2E",  // deeper terracotta
  "#5C6B5A",  // sage
  "#3F4A5C",  // slate
  "#1A1714",  // ink (monochrome)
];

const THEME_NOTES = {
  institutional: "Sans-serif, tight grid, mono numerics. Best for debt-fund / institutional credit audiences.",
  editorial: "Serif headlines, generous whitespace, italic refinements. Best for narrative-led / family-office reads.",
  architectural: "Dark warm-ink palette, oversized display, restrained type. Best for design-led audiences.",
};

function RhodesTweaksApp() {
  const [t, setTweak] = useTweaks(RH_TWEAK_DEFAULTS);

  // Apply theme + density to <body>; accent via CSS variable.
  React.useEffect(() => {
    document.body.setAttribute("data-theme", t.theme);
    document.body.setAttribute("data-density", t.density);
    document.body.style.setProperty("--accent", t.accent);
  }, [t.theme, t.density, t.accent]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Visual direction" />
      <TweakRadio
        label="Theme"
        value={t.theme}
        options={["institutional", "editorial", "architectural"]}
        onChange={(v) => setTweak("theme", v)}
      />
      <div style={{
        fontSize: 11,
        lineHeight: 1.45,
        color: "rgba(41,38,27,.62)",
        padding: "2px 0 6px",
      }}>
        {THEME_NOTES[t.theme]}
      </div>

      <TweakSection label="Density" />
      <TweakRadio
        label="Spacing"
        value={t.density}
        options={["compact", "regular", "comfy"]}
        onChange={(v) => setTweak("density", v)}
      />

      <TweakSection label="Accent color" />
      <TweakColor
        label="Accent"
        value={t.accent}
        options={RH_ACCENT_OPTIONS}
        onChange={(v) => setTweak("accent", v)}
      />

      <TweakSection label="Navigation" />
      <div style={{ display: "flex", gap: 6 }}>
        <TweakButton
          label="⤴ Cover"
          onClick={() => document.querySelector("deck-stage")?.goTo(0)}
        />
        <TweakButton
          label="Appendix →"
          onClick={() => {
            const ds = document.querySelector("deck-stage");
            if (!ds) return;
            const total = ds.querySelectorAll(":scope > section").length;
            ds.goTo(Math.max(0, total - 2));
          }}
        />
      </div>
    </TweaksPanel>
  );
}

// Mount
(function mount() {
  const root = document.createElement("div");
  root.id = "rh-tweaks-root";
  document.body.appendChild(root);
  ReactDOM.createRoot(root).render(<RhodesTweaksApp />);
})();
