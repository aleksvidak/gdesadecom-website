/**
 * Sav tekst sajta na jednom mestu — menjaj slobodno, komponente samo čitaju odavde.
 *
 * Napomena o tonu (odluka 2026-07-16, posle copy review-a):
 * - jedan registar za ceo sajt: neutralno / persiranje ("Vaša ulaznica"), bez mešanja sa "ti"
 * - bez lažnih "uživo" tvrdnji: primeri su vremenski neutralni i označeni sa "primer"
 * - dan u rečenici mora da se slaže sa danom u meta podacima
 */

export type CategoryKey =
  | 'sport'
  | 'umetnost'
  | 'edukacija'
  | 'igraonice'
  | 'outdoor'
  | 'kampovi'
  | 'rodjendani'
  | 'muzika'
  | 'nauka'
  | 'vodene'

export interface Category {
  label: string
  /** svetla podloga (Tailwind 50 nijansa kategorije) */
  bg: string
  /** tekst na svetloj podlozi (700 nijansa — AA kontrast na bg) */
  fg: string
  /** tačka na tamnoj tabli polazaka (500 nijansa) */
  dot: string
}

export const categories: Record<CategoryKey, Category> = {
  sport: { label: 'Sport', bg: '#FFF7ED', fg: '#C2410C', dot: '#F97316' },
  umetnost: { label: 'Umetnost', bg: '#FAF5FF', fg: '#7E22CE', dot: '#A855F7' },
  edukacija: { label: 'Edukacija', bg: '#EFF6FF', fg: '#1D4ED8', dot: '#3B82F6' },
  igraonice: { label: 'Igraonice', bg: '#FDF2F8', fg: '#BE185D', dot: '#EC4899' },
  outdoor: { label: 'Outdoor', bg: '#F0FDF4', fg: '#15803D', dot: '#22C55E' },
  kampovi: { label: 'Kampovi', bg: '#FFFBEB', fg: '#B45309', dot: '#F59E0B' },
  rodjendani: { label: 'Rođendani', bg: '#FDF4FF', fg: '#A21CAF', dot: '#D946EF' },
  muzika: { label: 'Muzika i ples', bg: '#F0FDFA', fg: '#0F766E', dot: '#14B8A6' },
  nauka: { label: 'Nauka i tehnologija', bg: '#F5F3FF', fg: '#6D28D9', dot: '#8B5CF6' },
  vodene: { label: 'Vodene aktivnosti', bg: '#ECFEFF', fg: '#0E7490', dot: '#06B6D4' },
}

export const nav = {
  brand: 'Gde sa decom?',
  privacy: 'Privatnost',
}

export const hero = {
  /** naslov je razdvojen da bi "?" mogao da bude u brend indigo boji */
  titleLead: 'Gde sa decom',
  titleMark: '?',
  tabs: {
    sada: 'Sada',
    danas: 'Danas',
    vikend: 'Za vikend',
  },
  tabsAriaLabel: 'Kada',
  soon: 'Igralište · uskoro na App Store',
}

export type AnswerMode = 'sada' | 'danas' | 'vikend'

export interface Answer {
  /** topla rečenica-odgovor; bez tvrdnji o trenutnom vremenu/danu */
  line: string
  title: string
  /** termin · uzrast — bez izmišljenih kilometara i "slobodnih termina" */
  meta: string
  /** oznaka kategorije na kartici (gornja linija, kao org na pravoj kartici) */
  catLabel: string
  /** uzrast za indigo tag (kao na pravoj list-row kartici) */
  ageTag: string
  catKey: CategoryKey
}

export const answers: Record<AnswerMode, Answer[]> = {
  sada: [
    {
      line: 'Sunčan dan? Pravo vreme za avanturu napolju.',
      title: 'Avantura park',
      meta: 'ceo dan',
      catLabel: 'Outdoor',
      ageTag: '3–10 god',
      catKey: 'outdoor',
    },
    {
      line: 'Do ručka ima taman vremena za igraonicu.',
      title: 'Igraonica Žirafa',
      meta: 'svaki dan',
      catLabel: 'Igraonice',
      ageTag: '2–6 god',
      catKey: 'igraonice',
    },
  ],
  danas: [
    {
      line: 'Kiša popodne? Imamo plan B.',
      title: 'Keramika za male ruke',
      meta: 'subotom · 16:00',
      catLabel: 'Umetnost',
      ageTag: '4–7 god',
      catKey: 'umetnost',
    },
    {
      line: 'Popodne za male naučnike — prave se vulkani.',
      title: 'Naučna radionica: vulkani',
      meta: 'radnim danima · 17:30',
      catLabel: 'Nauka',
      ageTag: '6–10 god',
      catKey: 'nauka',
    },
  ],
  vikend: [
    {
      line: 'Nedelja rešena: predstava, pa sladoled.',
      title: 'Predstava: Mačak u čizmama',
      meta: 'nedelja · 17:00',
      catLabel: 'Dešavanja',
      ageTag: '3+ god',
      catKey: 'kampovi',
    },
    {
      line: 'Veliki dan se bliži? Rođendaonice čekaju.',
      title: 'Rođendan u igraonici Zmajče',
      meta: 'vikendom · do 12 dece',
      catLabel: 'Rođendani',
      ageTag: '2–10 god',
      catKey: 'rodjendani',
    },
  ],
}

export interface BoardRow {
  time: string
  name: string
  /** oznaka kategorije u redu (može kraća od pune, npr. "Nauka") */
  catLabel: string
  catKey: CategoryKey
  meta: string
}

export const board = {
  title: 'Aktivnosti u subotu',
  live: 'u aplikaciji — uživo',
  rows: [
    { time: '10:00', name: 'Mala škola plivanja', catLabel: 'Vodene aktivnosti', catKey: 'vodene', meta: '4–7 god' },
    { time: '11:30', name: 'Fudbalić subotom', catLabel: 'Sport', catKey: 'sport', meta: '5–9 god' },
    { time: '12:00', name: 'Mačak u čizmama', catLabel: 'Dešavanja', catKey: 'kampovi', meta: '3+ god' },
    { time: '16:00', name: 'Keramika za male ruke', catLabel: 'Umetnost', catKey: 'umetnost', meta: '4–7 god' },
    { time: '17:30', name: 'Mali naučnici: vulkani', catLabel: 'Nauka', catKey: 'nauka', meta: '6–10 god' },
    { time: '18:00', name: 'Ritmika i ples', catLabel: 'Muzika i ples', catKey: 'muzika', meta: '3–6 god' },
  ] satisfies BoardRow[],
  footnote: 'Primer jednog dana — pravi raspored stiže sa aplikacijom Igralište.',
}

export interface ManifestoSegment {
  text: string
  /** ako je zadat, tekst dobija obojeni highlight te kategorije */
  catKey?: CategoryKey
}

export const manifesto = {
  kicker: 'Jedno pitanje · hiljadu odgovora',
  segments: [
    { text: 'Za sunčan dan ' },
    { text: 'park u komšiluku', catKey: 'outdoor' },
    { text: ', za kišno popodne ' },
    { text: 'radionica keramike', catKey: 'umetnost' },
    { text: ', za mnogo energije ' },
    { text: 'mala škola sporta', catKey: 'sport' },
    { text: ', za veliki dan ' },
    { text: 'rođendaonica', catKey: 'rodjendani' },
    { text: ' — i za svako „šta ćemo danas?“ po jedno ' },
    { text: 'dešavanje', catKey: 'kampovi' },
    { text: ' više.' },
  ] satisfies ManifestoSegment[],
  sub: 'Gde sa decom? je platforma koja pomaže roditeljima da pronađu kvalitetne aktivnosti za svoju decu — i da se direktno dogovore sa organizatorima, porukom, bez telefonskih poziva. Verujemo da svako dete zaslužuje pristup zabavnim i edukativnim sadržajima.',
}

export const ticket = {
  kicker: 'Vaša ulaznica',
  title: 'Igralište — aplikacija platforme Gde sa decom?',
  desc: 'Vaš džepni vodič kroz svet dečijih aktivnosti: predlozi prema uzrastu, vremenu i kraju grada, i direktna poruka organizatoru.',
  stubPlatform: 'iOS · App Store',
  stubSoon: 'Uskoro',
}

export const footer = {
  privacy: 'Politika privatnosti',
  contact: 'Kontakt',
  contactEmail: 'kontakt@gdesadecom.rs',
  copyright: (year: number) => `© ${year} Gde sa decom?`,
}
