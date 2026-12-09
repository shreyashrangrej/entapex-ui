import { codeToHtml } from "shiki";

/** Highlights on the server, once per input. Colours come out as --shiki-light/--shiki-dark. */
export async function highlight(code: string, lang = "tsx") {
  "use cache";
  return codeToHtml(code.trimEnd(), {
    lang,
    themes: { light: "vitesse-light", dark: "vitesse-dark" },
    defaultColor: false,
  });
}
