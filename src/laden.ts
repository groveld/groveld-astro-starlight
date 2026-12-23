/** De laden van de kast. `map` is de map in src/content/docs. */
export const laden = [
  { map: "linux", icon: "linux", label: "Linux en servers", tekening: "server" },
  { map: "web", icon: "server", label: "Webservers", tekening: "web" },
  { map: "radio", icon: "signal", label: "Radio", tekening: "portofoon" },
  { map: "windows", icon: "laptop", label: "Windows", tekening: "boom" },
  { map: "hackercultuur", icon: "rocket", label: "Hackercultuur", tekening: "tent" },
] as const;

/** Laden die naar een repository op GitHub gaan in plaats van naar notities. */
export const projecten = [
  { url: "https://github.com/groveld/home-assistant", label: "Home Assistant", tekening: "huis" },
  { url: "https://github.com/groveld/nixos-config", label: "NixOS", tekening: "sneeuwvlok" },
  { url: "https://github.com/groveld/sinkhole", label: "DNS-sinkhole", tekening: "trechter" },
] as const;

export const statussen = {
  actueel: { label: "actueel", uitleg: "" },
  ruw: { label: "ruw", uitleg: "Dit is een ruwe aantekening, nog niet af." },
  nakijken: { label: "nakijken", uitleg: "Dit heb ik al een tijd niet gecontroleerd." },
  verouderd: { label: "verouderd", uitleg: "Dit gaat over oude versies. Neem het niet zomaar over." },
  herinnering: { label: "herinnering", uitleg: "" },
} as const;
