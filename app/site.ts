/** Business details used across the page. Update here once, it changes everywhere. */
export const PHONE_DISPLAY = "+91 9359433522";
export const PHONE_TEL = "+919359433522";
const WHATSAPP_MESSAGE = encodeURIComponent("Hi, I'm interested in your products.");
export const WHATSAPP_URL = `https://wa.me/${PHONE_TEL.replace("+", "")}?text=${WHATSAPP_MESSAGE}`;
export const EMAIL = "rihanashaik1507@gmail.com";
export const INSTAGRAM_HANDLE = "@_rehanas_haikh441_";
export const INSTAGRAM_URL = "https://www.instagram.com/_rehanas_haikh441_/";

export const STORE_LINES = ["Molloca merxes", "St cruz tiswadi", "Panjim, GOA - 403001"];
const MAP_QUERY = encodeURIComponent("St Cruz, Tiswadi, Panjim, Goa 403001");
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;
export const MAPS_EMBED = `https://maps.google.com/maps?q=${MAP_QUERY}&z=14&output=embed`;
