import { defineEcConfig } from "@astrojs/starlight/expressive-code";

// Codeblokken in de kleuren van de site: gewone tekst blauw, en alleen waarden (tekst tussen
// aanhalingstekens, getallen) rood. Dezelfde tinten als de reeksen in src/styles/site.css.
const kleuren = {
  light: { tekst: "#122f67", commentaar: "#4a6391", opdracht: "#29519f", waarde: "#a30001", leesteken: "#4a6391" },
  dark: { tekst: "#e9eff9", commentaar: "#8ba2cb", opdracht: "#93b4f0", waarde: "#fda19c", leesteken: "#8ba2cb" },
};

export default defineEcConfig({
  // Geen lege vensterbalk boven opdrachten; een blok met title="..." houdt wel zijn kop.
  defaultProps: { overridesByLang: { "bash,sh,shell,zsh,shellscript,shellsession,console,powershell": { frame: "code" } } },
  customizeTheme(theme) {
    const k = kleuren[theme.type];
    theme.fg = k.tekst;
    theme.colors["editor.foreground"] = k.tekst;
    theme.settings = [
      { settings: { foreground: k.tekst } },
      { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: k.commentaar } },
      { scope: ["keyword", "storage", "entity.name.function", "entity.name.tag", "support.function", "support.type", "entity.other.attribute-name"], settings: { foreground: k.opdracht } },
      { scope: ["string.quoted", "punctuation.definition.string", "constant.numeric", "constant.language"], settings: { foreground: k.waarde } },
      { scope: ["keyword.operator", "punctuation.separator", "punctuation.terminator"], settings: { foreground: k.leesteken } },
    ].map(({ scope, settings }) => ({ name: undefined, scope: scope ?? [], settings: { fontStyle: undefined, ...settings } }));
    return theme;
  },
  styleOverrides: {
    // Zelfde rand en hoeken als de tabellen.
    borderRadius: "5px",
    borderColor: "var(--rand)",
    codeLineHeight: "1.6",
    codePaddingBlock: "0.85rem",
  },
});
