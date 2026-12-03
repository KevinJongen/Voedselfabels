import { GroundingSource, Myth } from '../types';

export const MYTHS: Myth[] = [
  { id: '1', title: 'Van light-frisdrank kom je aan', category: 'Drinken', icon: 'drink', question: 'Wat betekent light? Is uitleg over de drank hetzelfde als bewijs voor deze uitspraak?', search: 'light frisdrank gewicht zoetstoffen' },
  { id: '2', title: 'Een detox-kuur reinigt je lichaam', category: 'Gezondheid', icon: 'leaf', question: 'Wat bedoelt de schrijver met reinigen? Zoek of er bewijs staat voor de belofte.', search: 'detox kuur werking bewijs' },
  { id: '3', title: 'Na 8 uur ’s avonds eten is ongezond', category: 'Eetmomenten', icon: 'clock', question: 'Gaat de bron echt over acht uur, of over je eetpatroon in het algemeen?', search: 'laat eten eetmomenten onderzoek voeding' },
  { id: '4', title: 'Van chocolade krijg je puistjes', category: 'Huid', icon: 'chocolate', question: 'Beschrijft de schrijver onderzoek, of vertelt iemand alleen wat die zelf heeft gemerkt?', search: 'chocolade puistjes onderzoek acne' },
  { id: '5', title: 'Vetten zijn altijd slecht voor je', category: 'Voeding', icon: 'oil', question: 'Let op het woord altijd. Maakt de bron verschil tussen soorten vet?', search: 'soorten vet Voedingscentrum Hartstichting' },
  { id: '6', title: 'Biologisch eten is altijd gezonder', category: 'Keurmerken', icon: 'apple', question: 'Gaat de tekst over je gezondheid, over het milieu of over allebei?', search: 'biologisch voedsel gezonder onderzoek keurmerk' },
];

export const STARTERS: Record<string, GroundingSource[]> = {
  '1': [
    { title: 'Voedingscentrum · Frisdrank', url: 'https://www.voedingscentrum.nl/encyclopedie/frisdrank', snippet: 'Zoek het stukje over light-frisdrank.' },
    { title: 'Diabetes Fonds · Zoetstoffen', url: 'https://www.diabetesfonds.nl/gezond-leven/gezond-eten/veelgestelde-vragen-over-suiker/hoe-zit-het-met-zoetstoffen', snippet: 'Kijk hoe de bron het verschil uitlegt tussen een verband en een oorzaak.' },
  ],
  '2': [
    { title: 'Voedingscentrum · Ontgiften (detox)', url: 'https://www.voedingscentrum.nl/encyclopedie/ontgiften.aspx', snippet: 'Lees de uitleg over wat detox betekent.' },
    { title: 'NOS · Wat weten we van detoxen?', url: 'https://nos.nl/artikel/2473476-effect-detoxen-nooit-aangetoond-kan-schadelijk-zijn-en-averechts-werken', snippet: 'Bekijk welke deskundige dit nieuwsartikel aan het woord laat.' },
  ],
  '3': [
    { title: 'Voedingscentrum · Energiebalans', url: 'https://www.voedingscentrum.nl/nl/encyclopedie/energie.aspx#energiebalans', snippet: 'Controleer of de uitleg over tijdstip, hoeveelheden of allebei gaat.' },
    { title: 'Voedingscentrum · Onderzoek naar eetmomenten', url: 'https://www.voedingscentrum.nl/encyclopedie/intermittent-vasten.aspx', snippet: 'Zoek wat er staat over een regelmatig eetpatroon. Dit is geen opdracht om te vasten.' },
  ],
  '4': [
    { title: 'Thuisarts · Puistjes (acne)', url: 'https://www.thuisarts.nl/acne/ik-heb-puistjes-acne-wat-kan-ik-doen', snippet: 'Zoek wat huisartsen schrijven over puistjes en voeding.' },
    { title: 'NVDV · Uitleg van huidartsen over acne', url: 'https://www.nvdv.nl/huidaandoening/acne/', snippet: 'Zoek of de huidartsen apart iets zeggen over voeding.' },
  ],
  '5': [
    { title: 'Voedingscentrum · Vetten', url: 'https://www.voedingscentrum.nl/encyclopedie/vetten.aspx', snippet: 'Kijk hoe de bron soorten vetten uit elkaar houdt.' },
    { title: 'Hartstichting · Vetten en je hart', url: 'https://www.hartstichting.nl/gezond-leven/gezond-eten/vetten-welke-zijn-goed-voor-je-hart-en-bloedvaten', snippet: 'Kijk hoe breed of juist hoe specifiek de informatie is.' },
  ],
  '6': [
    { title: 'Voedingscentrum · Biologisch', url: 'https://www.voedingscentrum.nl/encyclopedie/biologisch.aspx', snippet: 'Lees welke vraag over gezondheid wordt beantwoord.' },
    { title: 'Milieu Centraal · Biologisch eten', url: 'https://www.milieucentraal.nl/eten-en-drinken/milieubewust-eten/biologisch/', snippet: 'Let op het verschil tussen milieu en gezondheid.' },
  ],
};

export function cleanSourceURL(input: string): string | null {
  const raw = input.trim();
  if (!raw || /[\s\\]/.test(raw)) return null;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(raw) ? raw : 'https://' + raw);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || !url.hostname.includes('.')) return null;
    return url.href;
  } catch {
    return null;
  }
}
export function sourceKey(href: string): string {
  const url = new URL(href);
  for (const key of Array.from(url.searchParams.keys())) if (key.startsWith('utm_')) url.searchParams.delete(key);
  url.searchParams.sort();
  return url.hostname.replace(/^www\./, '') + url.pathname.replace(/\/$/, '') + url.search;
}
