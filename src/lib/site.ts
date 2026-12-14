export const SITE_NAME = "Jungle Diaries";
export const TAGLINE = "Your Journey. Your Story. Our Wild Connection.";

export const WHATSAPP_NUMBER = "919258234040";
export const PHONES = ["+91 92582 34040"] as const;
export const AMALTAS_EMAIL = "amaltasbythejunglediaries@gmail.com";
export const DESTINN_EMAIL = "destindhellaretreat@gmail.com";
export const EAZOTEL_ENDPOINT = "https://nexon.eazotel.com/eazotel/addcontacts";
export const EAZOTEL_DOMAIN = process.env.NEXT_PUBLIC_EAZOTEL_DOMAIN ?? "Jungle Diaries";
export const EAZOTEL_HID = process.env.NEXT_PUBLIC_EAZOTEL_HID ?? "";

export const LINKS = {
  amaltasSite: "https://amaltasvilla.com/",
  destinnSite: "https://destindhellaretreat.com/",
  amaltasInstagram: "https://www.instagram.com/amaltasbyjunglediaries11/",
  destinnInstagram: "https://www.instagram.com/destinndhelaretreat/",
  permitPortal: "https://corbettonline.uk.gov.in/",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Himmatpur+Dotiyal%2C+Dhela+Road%2C+Ramnagar%2C+Uttarakhand+244715",
  amaltasDirections: "https://www.google.com/maps/dir/?api=1&destination=The+Amaltas+Villa+by+Jungle+Diaries%2C+Dhela+Road%2C+Himmatpur+Dotiyal%2C+Ramnagar%2C+Uttarakhand+244715",
  destinnDirections: "https://www.google.com/maps/dir/?api=1&destination=Destinn+Dhela+Retreat+by+Jungle+Diaries%2C+Ramnagar%2C+Uttarakhand+244715",
} as const;

export type NavItem = { href: string; label: string; hint: string };

export const NAV: NavItem[] = [
  { href: "/", label: "Home", hint: "Jungle Diaries in Corbett" },
  { href: "/about", label: "About Us", hint: "Our belief and our team" },
  { href: "/amaltas-villa", label: "Amaltas Villa", hint: "Boutique villa · 5 rooms" },
  { href: "/destinn-dhela-retreat", label: "Destinn Dhela", hint: "Nature retreat · 14 rooms" },
  { href: "/gallery", label: "Gallery", hint: "A visual journey of our stays" },
  { href: "/safaris", label: "Safaris & Journeys", hint: "Zones, seasons & Uttarakhand tours" },
  { href: "/contact-us", label: "Contact Us", hint: "Get in touch on WhatsApp" },
];

export function whatsappLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const GENERAL_ENQUIRY = "Hello Jungle Diaries, I'd like help planning a trip to Jim Corbett.";

export function siteUrl() {
  const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return prod ? `https://${prod}` : "http://localhost:3000";
}
