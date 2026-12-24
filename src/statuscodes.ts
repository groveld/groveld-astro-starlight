/**
 * Alle officiële foutcodes van HTTP (4xx en 5xx), volgens het register van IANA:
 * https://www.iana.org/assignments/http-status-codes/
 * Elke regel wordt een pagina op /status/<code>/; 404 is ook de pagina voor adressen die niet bestaan.
 */
export type Voorwerp = "leeg" | "slot" | "klok" | "papier" | "vol" | "stekker" | "wegwijzer" | "lus" | "theepot";

export interface Statuscode {
  code: number;
  naam: string;
  titel: string;
  uitleg: string;
  /** Wat er in de lade ligt, zie Statuslade.astro. */
  voorwerp: Voorwerp;
  /** Heeft het zin om de pagina opnieuw te laden? */
  opnieuw?: boolean;
}

export const statuscodes: Statuscode[] = [
  { code: 400, naam: "Bad Request", titel: "Deze vraag begrijp ik niet", uitleg: "Je browser stuurde iets wat de server niet kan lezen. Vaak is het adres verminkt geraakt bij het kopiëren.", voorwerp: "wegwijzer" },
  { code: 401, naam: "Unauthorized", titel: "Eerst inloggen", uitleg: "Deze lade gaat alleen open als de server weet wie je bent. Je bent niet ingelogd, of je gegevens klopten niet.", voorwerp: "slot" },
  { code: 402, naam: "Payment Required", titel: "Hier moet eerst betaald worden", uitleg: "Deze code is ooit gereserveerd voor betalen op het web en wordt bijna nergens gebruikt. Op deze site is alles gratis.", voorwerp: "slot" },
  { code: 403, naam: "Forbidden", titel: "Deze lade zit op slot", uitleg: "De server weet wat je zoekt, maar je mag er niet bij. Opnieuw proberen verandert daar niets aan.", voorwerp: "slot" },
  { code: 404, naam: "Not Found", titel: "Deze lade is leeg", uitleg: "Op dit adres ligt niets. Misschien is de notitie verhuisd, of zit er een tikfout in het adres.", voorwerp: "leeg" },
  { code: 405, naam: "Method Not Allowed", titel: "Zo gaat deze lade niet open", uitleg: "Het adres bestaat, maar niet voor deze manier van opvragen. Dat gebeurt bijvoorbeeld als een formulier naar een gewone pagina wordt gestuurd.", voorwerp: "wegwijzer" },
  { code: 406, naam: "Not Acceptable", titel: "Niet in de vorm die je vroeg", uitleg: "Je browser vroeg om een taal of bestandssoort die de server hier niet heeft.", voorwerp: "wegwijzer" },
  { code: 407, naam: "Proxy Authentication Required", titel: "Eerst inloggen bij de proxy", uitleg: "Tussen jou en deze site staat een proxy die wil weten wie je bent. Log daar in, of vraag het de beheerder van je netwerk.", voorwerp: "slot" },
  { code: 408, naam: "Request Timeout", titel: "Dat duurde te lang", uitleg: "De server heeft gewacht, maar je vraag kwam niet op tijd helemaal binnen. Vaak ligt dat aan een trage verbinding.", voorwerp: "klok", opnieuw: true },
  { code: 409, naam: "Conflict", titel: "Iemand was je voor", uitleg: "Je wijziging botst met hoe het er nu bij staat. Haal eerst de nieuwste versie op en probeer het dan opnieuw.", voorwerp: "wegwijzer", opnieuw: true },
  { code: 410, naam: "Gone", titel: "Deze lade is opgeruimd", uitleg: "Hier lag wel iets, maar het is bewust weggehaald en komt niet terug.", voorwerp: "leeg" },
  { code: 411, naam: "Length Required", titel: "Hoe lang wordt het?", uitleg: "De server wil vooraf weten hoeveel gegevens er komen, en dat stond er niet bij.", voorwerp: "papier" },
  { code: 412, naam: "Precondition Failed", titel: "De voorwaarde klopt niet meer", uitleg: "Je browser vroeg iets op onder een voorwaarde waaraan niet meer wordt voldaan. Meestal is de pagina intussen veranderd.", voorwerp: "wegwijzer", opnieuw: true },
  { code: 413, naam: "Content Too Large", titel: "Dit past niet in de lade", uitleg: "Wat je verstuurt is groter dan de server aanneemt. Probeer het met een kleiner bestand of een korter bericht.", voorwerp: "vol" },
  { code: 414, naam: "URI Too Long", titel: "Dit adres is te lang", uitleg: "Het webadres is langer dan de server wil lezen. Haal weg wat er achter het vraagteken staat en probeer het nog eens.", voorwerp: "papier" },
  { code: 415, naam: "Unsupported Media Type", titel: "Dit soort bestand past hier niet", uitleg: "De server kan niets met het bestandstype dat je hebt gestuurd.", voorwerp: "vol" },
  { code: 416, naam: "Range Not Satisfiable", titel: "Dat stuk bestaat niet", uitleg: "Er is gevraagd om een deel van een bestand dat voorbij het einde ligt. Begin een afgebroken download opnieuw vanaf het begin.", voorwerp: "papier" },
  { code: 417, naam: "Expectation Failed", titel: "Dat kan ik niet beloven", uitleg: "Je browser stelde vooraf een eis waaraan de server niet kan voldoen.", voorwerp: "wegwijzer" },
  { code: 418, naam: "I’m a teapot", titel: "Ik ben een theepot", uitleg: "En met een theepot zet je geen koffie. Deze code begon in 1998 als 1 aprilgrap en is officieel ongebruikt, maar hoort er toch bij.", voorwerp: "theepot" },
  { code: 421, naam: "Misdirected Request", titel: "Verkeerd bezorgd", uitleg: "Je vraag kwam uit bij een server die niet over dit adres gaat. Met een nieuwe verbinding komt het meestal goed.", voorwerp: "wegwijzer", opnieuw: true },
  { code: 422, naam: "Unprocessable Content", titel: "Leesbaar, maar het klopt niet", uitleg: "De server kan lezen wat je stuurde, maar er staat iets in waar hij niets mee kan. Kijk de ingevulde velden nog eens na.", voorwerp: "papier" },
  { code: 423, naam: "Locked", titel: "Even in gebruik", uitleg: "Iemand anders is hiermee bezig en heeft het zolang op slot gezet.", voorwerp: "slot", opnieuw: true },
  { code: 424, naam: "Failed Dependency", titel: "De vorige stap ging mis", uitleg: "Dit hangt af van een eerdere opdracht, en die is niet gelukt.", voorwerp: "lus" },
  { code: 425, naam: "Too Early", titel: "Iets te vroeg", uitleg: "Je vraag kwam binnen voordat de beveiligde verbinding helemaal klaar was. De server wacht liever tot dat zeker is.", voorwerp: "klok", opnieuw: true },
  { code: 426, naam: "Upgrade Required", titel: "Een nieuwere verbinding nodig", uitleg: "De server wil verder met een ander protocol dan je browser gebruikt. Werk je browser bij.", voorwerp: "stekker" },
  { code: 428, naam: "Precondition Required", titel: "Eerst een voorwaarde", uitleg: "De server wil weten op welke versie je wijziging is gebaseerd, zodat je niet per ongeluk andermans werk overschrijft.", voorwerp: "wegwijzer" },
  { code: 429, naam: "Too Many Requests", titel: "Rustig aan met die lades", uitleg: "Er kwamen in korte tijd te veel vragen van jouw kant. Wacht even en probeer het dan nog eens.", voorwerp: "klok", opnieuw: true },
  { code: 431, naam: "Request Header Fields Too Large", titel: "Te veel bagage", uitleg: "Je browser stuurt te veel extra gegevens mee, meestal cookies. Wis de cookies van deze site en probeer het opnieuw.", voorwerp: "vol", opnieuw: true },
  { code: 451, naam: "Unavailable For Legal Reasons", titel: "Dit mag niet getoond worden", uitleg: "De inhoud is om juridische redenen geblokkeerd. Het nummer verwijst naar Fahrenheit 451, het boek over boekverbranding.", voorwerp: "slot" },
  { code: 500, naam: "Internal Server Error", titel: "Er ging hier iets stuk", uitleg: "De server liep vast op je vraag. Dat ligt niet aan jou.", voorwerp: "stekker", opnieuw: true },
  { code: 501, naam: "Not Implemented", titel: "Dit kan de server nog niet", uitleg: "Je vraagt om iets wat de server niet heeft geleerd.", voorwerp: "stekker" },
  { code: 502, naam: "Bad Gateway", titel: "Onzin van de buurman", uitleg: "Een tussenliggende server kreeg een antwoord waar hij niets mee kon. Meestal is dat van korte duur.", voorwerp: "stekker", opnieuw: true },
  { code: 503, naam: "Service Unavailable", titel: "Even dicht", uitleg: "De server is te druk of er wordt aan gewerkt. Probeer het over een paar minuten nog eens.", voorwerp: "stekker", opnieuw: true },
  { code: 504, naam: "Gateway Timeout", titel: "Geen antwoord gekregen", uitleg: "Een tussenliggende server wachtte op een andere, maar die gaf niet op tijd antwoord.", voorwerp: "klok", opnieuw: true },
  { code: 505, naam: "HTTP Version Not Supported", titel: "Dit dialect spreek ik niet", uitleg: "Je browser gebruikt een versie van HTTP die de server niet ondersteunt. Een bijgewerkte browser helpt meestal.", voorwerp: "wegwijzer" },
  { code: 506, naam: "Variant Also Negotiates", titel: "De server komt er niet uit", uitleg: "Bij het kiezen van de juiste versie van deze pagina verwijst de server naar zichzelf. Dat is een fout in de instellingen.", voorwerp: "lus" },
  { code: 507, naam: "Insufficient Storage", titel: "De kast zit vol", uitleg: "De server heeft geen ruimte meer om dit op te slaan.", voorwerp: "vol" },
  { code: 508, naam: "Loop Detected", titel: "Rondje gelopen", uitleg: "De server kwam tijdens het zoeken steeds weer op dezelfde plek uit en is gestopt.", voorwerp: "lus" },
  { code: 510, naam: "Not Extended", titel: "Er ontbreekt een uitbreiding", uitleg: "De server heeft meer informatie nodig om dit te kunnen doen. Deze code is inmiddels vervallen.", voorwerp: "papier" },
  { code: 511, naam: "Network Authentication Required", titel: "Eerst aanmelden bij het netwerk", uitleg: "Je zit waarschijnlijk op wifi van een hotel, trein of café. Meld je daar eerst aan en kom dan terug.", voorwerp: "slot", opnieuw: true },
];
