import { COMMON } from './i18n'
import { gallery, mapsDir, mapsEmbed, mapsSearch, u, type Hours, type Intent } from './base'
export type { Lang, Action } from './base'

// Verified on Google Maps (Dec 2026). Re-check before launch.
const PLACE = "\"Premium Care\" Fizioterapi, Muharrem Fejza 1, Prishtinë"
export const SITE = {
  name: "Premium Care Fizioterapi",
  short: "Premium Care",
  tagline: {"sq": "Fizioterapi · Prishtinë", "en": "Physiotherapy · Prishtina"},
  storageKey: "premiumcare-lang",
  address: "Muharrem Fejza 1, Prishtinë 10000, Kosovo",
  phoneDisplay: "+383 44 282 545",
  phoneHref: "tel:+38344282545",
  rating: 5.0,
  reviews: 42,
  ratingBars: [42, 0, 0, 0, 0],
  mapsReviews: mapsSearch(PLACE),
  mapsDirections: mapsDir(PLACE),
  mapsEmbed: mapsEmbed(PLACE),
  timeZone: 'Europe/Belgrade',
  hours: [null, [600, 1140], [600, 1140], [600, 1140], [600, 1140], [600, 1140], null] as Hours,
}

// Stock photos (Unsplash License). NOT the business's own photos.
export const IMG = {
  hero: u("1600881333168-2ef49b341f30", 1400, 1600),
  heroPos: 'center',
  about: u("1580281657702-257584239a55", 1200, 1400),
  services: ["1519823551278-64ac92734fb1", "1616279969856-759f316a5ac1", "1584515933487-779824d29309", "1588776814546-1ffcf47267a5"].map((id) => u(id, 900, 675)),
  gallery: gallery(["1518611012118-696072aa579a", "1544367567-0f2fcb009e0b", "1506126613408-eca07ce68773", "1597452485669-2c7bb5fef90d", "1571019613454-1cb2f99b2d8b", "1576091160550-2173dba999ef"]),
}

export const T = {
  sq: {
    ...COMMON.sq,
    title: "Premium Care Fizioterapi | Fizioterapi në Prishtinë",
    nav: [["services", "Shërbimet"], ["reviews", "Vlerësimet"], ["gallery", "Galeria"], ["faq", "Pyetje"], ["contact", "Kontakti"]] as [string, string][],
    hero: { eyebrow: "Fizioterapi · Prishtinë", title: "Fizioterapi cilësore,", titleAccent: "punë profesionale.", sub: "Trajtime fizioterapie nga një staf i dedikuar. 5.0 nga 42 vlerësime. E hënë – e premte, 10:00–19:00.", imgAlt: "Ushtrime shtrirjeje (fotografi ilustruese)", card: { label: "E hënë – e premte", value: "10:00 – 19:00", sub: "Me termin" } },
    stats: [["5.0★", "Vlerësimi në Google"], ["42", "Vlerësime, të gjitha 5★"], ["5", "Ditë në javë"], ["19:00", "Hapur deri"]] as [string, string][],
    services: { eyebrow: "Shërbimet", title: "Si ju ndihmojmë.", sub: "Trajtime fizioterapie; lista e plotë do të konfirmohet nga klinika.", ask: "Pyesni për këtë", items: [["Fizioterapi", "Fizioterapi cilësore, sipas vlerësimeve të pacientëve.", "Trajtim manual (fotografi ilustruese)"], ["Terapi manuale", "Trajtim me dorë për lehtësim dhe lëvizshmëri.", "Shtrirje e asistuar (fotografi ilustruese)"], ["Rehabilitim", "Rikuperim hap pas hapi pas lëndimeve.", "Duar që japin kujdes (fotografi ilustruese)"], ["Vlerësim fillestar", "Bisedë dhe vlerësim para trajtimit.", "Shqyrtim radiografie (fotografi ilustruese)"]] as [string, string, string][], note: "Shërbimet janë propozim i përgjithshëm për fizioterapi dhe duhet të konfirmohen nga pronari." },
    about: { eyebrow: "Rreth nesh", title: "Staf i dedikuar, punë profesionale.", p: "Pacientët e Premium Care përmendin fizioterapinë cilësore, stafin e dedikuar dhe punën profesionale. 42 vlerësime, të gjitha me pesë yje.", points: ["Fizioterapi cilësore", "Staf i dedikuar", "Punë profesionale"], imgAlt: "Dhomë trajtimi (fotografi ilustruese)" },
    reviews: { eyebrow: "Vlerësimet", title: "42 vlerësime. Të gjitha 5 yje.", themes: [["Punë profesionale", 3], ["Fizioterapi cilësore", 2], ["Staf i dedikuar", 2], ["Trajtimi", 2]] as [string, number][] },
    gallery: { eyebrow: "Galeria", title: "Lëvizje dhe rikuperim.", alts: ["Ushtrime në grup", "Yoga në perëndim", "Meditim", "Ushtrime me makinë", "Ushtrime për bark", "Stetoskop pranë laptopit"] },
    faq: { eyebrow: "Pyetje", title: "Pyetjet më të shpeshta.", items: [["Cili është orari?", "E hënë – e premte 10:00–19:00. Fundjavën jemi mbyllur."], ["Ku ndodheni?", "Në rrugën Muharrem Fejza 1, Prishtinë."], ["Si rezervoj termin?", "Na telefononi në +383 44 282 545."], ["Sa kushton një seancë?", "Çmimi varet nga trajtimi. Na telefononi."], ["Çfarë trajtime ofroni?", "Na telefononi dhe ju tregojmë cili trajtim ju përshtatet."]] as [string, string][] },
    contact: { eyebrow: "Kontakti", title: "Rezervoni seancën tuaj." },
  },
  en: {
    ...COMMON.en,
    title: "Premium Care Fizioterapi | Physiotherapy in Prishtina",
    nav: [["services", "Services"], ["reviews", "Reviews"], ["gallery", "Gallery"], ["faq", "FAQ"], ["contact", "Contact"]] as [string, string][],
    hero: { eyebrow: "Physiotherapy · Prishtina", title: "Quality physiotherapy,", titleAccent: "professional work.", sub: "Physiotherapy from a dedicated team. Rated 5.0 from 42 reviews. Monday – Friday, 10:00–19:00.", imgAlt: "Stretching exercises (illustrative photo)", card: { label: "Monday – Friday", value: "10:00 – 19:00", sub: "By appointment" } },
    stats: [["5.0★", "Google rating"], ["42", "Reviews, all 5★"], ["5", "Days a week"], ["19:00", "Open until"]] as [string, string][],
    services: { eyebrow: "Services", title: "How we help.", sub: "Physiotherapy treatments; the full list will be confirmed by the clinic.", ask: "Ask about this", items: [["Physiotherapy", "Quality physiotherapy, according to patient reviews.", "Manual treatment (illustrative photo)"], ["Manual therapy", "Hands-on treatment for relief and mobility.", "Assisted stretch (illustrative photo)"], ["Rehabilitation", "Step-by-step recovery after injury.", "Caring hands (illustrative photo)"], ["Initial assessment", "A conversation and assessment before treatment.", "X-ray review (illustrative photo)"]] as [string, string, string][], note: "Services are a general physiotherapy proposal; to be confirmed by the owner." },
    about: { eyebrow: "About", title: "Dedicated staff, professional work.", p: "Premium Care patients mention quality physiotherapy, dedicated staff and professional work. 42 reviews, all five stars.", points: ["Quality physiotherapy", "Dedicated staff", "Professional work"], imgAlt: "Treatment room (illustrative photo)" },
    reviews: { eyebrow: "Reviews", title: "42 reviews. All 5 stars.", themes: [["Professional work", 3], ["Quality physiotherapy", 2], ["Dedicated staff", 2], ["Treatment", 2]] as [string, number][] },
    gallery: { eyebrow: "Gallery", title: "Movement and recovery.", alts: ["Group exercise", "Yoga at sunset", "Meditation", "Machine exercise", "Core exercise", "Stethoscope next to a laptop"] },
    faq: { eyebrow: "FAQ", title: "Frequently asked questions.", items: [["What are your hours?", "Monday – Friday 10:00–19:00. Closed at weekends."], ["Where are you?", "At Muharrem Fejza 1, Prishtina."], ["How do I book?", "Call us on +383 44 282 545."], ["How much is a session?", "It depends on the treatment. Give us a call."], ["What treatments do you offer?", "Call us and we’ll tell you which treatment suits you."]] as [string, string][] },
    contact: { eyebrow: "Contact", title: "Book your session." },
  },
}

export const CHAT = {
  emoji: "🩺",
  sq: { title: "Asistenti i Premium Care", hello: "Përshëndetje! 👋 Jam asistenti virtual i Premium Care. Si mund t’ju ndihmoj?", chips: ["A jeni hapur tani?", "Orari", "Ku ndodheni?", "Shërbimet", "Çmimet", "Rezervo termin"] },
  en: { title: "Premium Care Assistant", hello: "Hi! 👋 I'm Premium Care's virtual assistant. How can I help?", chips: ["Are you open now?", "Opening hours", "Where are you?", "Services", "Prices", "Book an appointment"] },
}

export const CHAT_INTENTS: Intent[] = [
  { re: /shpin|qaf|gjur|kurriz|lendim|back|neck|knee|injur/, sq: "Na telefononi dhe fizioterapeuti ju tregon si mund t’ju ndihmojmë me këtë problem.", en: "Give us a call and the physiotherapist will tell you how we can help with this.", actions: ['call'] },
]
