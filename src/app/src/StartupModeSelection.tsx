import { Box, Check, Globe2, Info, Link2, Moon, Orbit, Play, Snowflake, Sun, Waves, X } from "lucide-react";
import { useState } from "react";
import { SourcesDialog } from "./SourcesDialog";
import { modeLinkFor } from "./modeLinks";
import { UI_COPY, type Language } from "./localization";
import type { VisualMode } from "./visualMode";
import { assetPath } from "./viewerAssetPath";

const modes = [
  ["day", Sun, "Tag", "Day", "Klares Tageslicht", "Clear daylight"],
  ["night", Moon, "Nacht", "Night", "Beleuchtete Straßen", "City lights"],
  ["snowstorm", Snowflake, "Schnee", "Snow", "Dichtes Schneetreiben", "Swirling snow"],
  ["flood", Waves, "Flut", "Flood", "Drei Meter Hochwasser", "Three metres of water"],
  ["schwellenraum", Orbit, "Traum", "Dream", "Schwellentraum", "Schwellentraum"],
  ["minecraft", Box, "Blöcke", "Blocks", "Minecraft-Ansicht", "Minecraft view"],
] as const;

export function StartupModeSelection({ initialMode, language, onLanguageChange, onStart, backdropUrl }: {
  initialMode: VisualMode;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onStart: (mode: VisualMode) => void;
  backdropUrl: string;
}) {
  const de = language === "de";
  const [mode, setMode] = useState(initialMode);
  const [sources, setSources] = useState(false);
  const [sharing, setSharing] = useState<"copied" | "select" | null>(null);
  const url = typeof window === "undefined" ? "" : modeLinkFor(window.location.href, mode, language);
  const copyText = UI_COPY[language];
  const choice = modes.find(([value]) => value === mode)!;
  const modeName = mode === "schwellenraum" ? copyText.schwellenraum : choice[de ? 2 : 3];
  const share = de ? "Direktlink kopieren" : "Copy direct link";
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setSharing("copied");
      window.setTimeout(() => setSharing(previous => previous === "copied" ? null : previous), 2400);
    } catch { setSharing("select"); }
  };
  return <main data-view="startup-mode-selection" className="stadt startup-mode-selection" data-sky={mode}>
    <div className="stadt-panorama" aria-hidden="true">
      <img src={backdropUrl || assetPath("dzi/regierungsviertel/startup-map.jpg")} alt="" fetchPriority="high" />
    </div>
    <header className="stadt-head">
      <div className="stadt-logo">
        <img src={assetPath("favicon.svg")} alt="" width="36" height="36" />
        Isometric Berlin
      </div>
      <button type="button" className="stadt-language" aria-label={de ? "Switch to English" : "Auf Deutsch wechseln"}
        onClick={() => {setSharing(null); onLanguageChange(de ? "en" : "de");}}>
        <Globe2 size={17} />{de ? "DE" : "EN"}
      </button>
    </header>
    <form className="stadt-start" onSubmit={event => {event.preventDefault(); onStart(mode);}}>
      <div className="stadt-intro">
        <h1>Berlin<span>.</span></h1>
        <p>{de ? "Entdecke die Stadt in 3D." : "Explore the city in 3D."}</p>
      </div>
      <fieldset>
        <legend>{de ? "Ansicht wählen" : "Choose a view"}</legend>
        <div className="stadt-modes">
          {modes.map(([value, Icon, german, english, description, detail]) =>
            <label key={value} data-mode={value} className={value === mode ? "active" : ""} title={de ? description : detail}>
              <input type="radio" name="startup-mode" checked={mode === value} value={value}
                onChange={() => {setMode(value); setSharing(null);}} />
              <Icon size={28} strokeWidth={1.9} aria-hidden="true" />
              {de ? german : english}
              {de && value === "day" && <span className="stadt-description">Normal</span>}
              {value === "schwellenraum" && <span className="stadt-description">
                <strong>{copyText.schwellenraum}</strong> · {copyText.videogameMode} · Dreamcore
              </span>}
              {mode === value && <i><Check size={12} strokeWidth={3.5} aria-hidden="true" /></i>}
            </label>)}
        </div>
      </fieldset>
      <div className="stadt-actions">
        <button type="submit" className="startup-launch stadt-launch">
          <Play size={19} fill="currentColor" aria-hidden="true" />{de ? "Berlin starten" : "Start Berlin"}
        </button>
        <button type="button" className="stadt-share" title={share} aria-label={share} onClick={copy}>
          {sharing === "copied" ? <Check /> : <Link2 size={23} />}
        </button>
        {sharing && <div role="status" className="stadt-status">
          {sharing === "copied" ? (de ? "Link kopiert" : "Link copied") :
            <><input aria-label={share} type="url" readOnly autoFocus value={url} onFocus={e => e.currentTarget.select()} />
            <button type="button" aria-label={de?"Schließen":"Close"} onClick={() => setSharing(null)}><X size={18}/></button></>}
        </div>}
      </div>
    </form>
    <footer className="stadt-foot">
      <button type="button" aria-haspopup="dialog" onClick={() => setSources(true)}><Info size={16}/>{de ? "Quellen & Lizenzen" : "Sources & licenses"}</button>
      <a className="stadt-direct" href={url}
        aria-label={de ? `${modeName} direkt öffnen` : `Open ${modeName} directly`}>
        {de ? "Direktlink" : "Direct link"} ↗
      </a>
    </footer>
    {sources && <SourcesDialog language={language} onClose={() => setSources(false)} />}
  </main>;
}
