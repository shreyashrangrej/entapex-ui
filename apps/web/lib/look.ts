/** The site-wide look the Customize popover controls. Values match globals.css selectors. */
export const STYLES = [
  { value: "classic", name: "Classic", hint: "Balanced sizes and spacing" },
  { value: "compact", name: "Compact", hint: "Less padding, same type" },
  { value: "soft", name: "Soft", hint: "Round and roomy" },
  { value: "sharp", name: "Sharp", hint: "Boxy, with mono labels" },
  { value: "dense", name: "Dense", hint: "Small, for data-heavy screens" },
] as const;

export const RADII = ["0", "0.3", "0.5", "0.75", "1"] as const;

export type Look = { style: string; radius: string };
export const DEFAULT_LOOK: Look = { style: "classic", radius: "0.75" };
export const LOOK_KEY = "entapex-look";

/** CSS variables a project needs on :root for the kit to match the chosen look. */
export const LOOK_VARIABLES = [
  "--radius",
  "--control-h",
  "--control-px",
  "--control-text",
  "--control-font",
  "--item-h",
  "--surface-p",
  "--check-size",
];

/** Inlined in the <head> by layout.tsx, so a saved look applies before first paint. */
export const applySavedLookScript = `try{var l=JSON.parse(localStorage.getItem("${LOOK_KEY}")||"{}"),d=document.documentElement.dataset;if(l.style&&l.style!=="classic")d.style=l.style;if(l.radius&&l.radius!=="0.75")d.radius=l.radius}catch(e){}`;
