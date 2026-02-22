/**
 * Zentrale Kontaktdaten – Werte kommen aus der .env-Datei.
 * Nie echte Daten hier eintragen; stattdessen .env befüllen.
 */

export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL as string;
/** Für href="tel:…" */
export const CONTACT_PHONE_TEL = import.meta.env.VITE_CONTACT_PHONE_TEL as string;
/** Für sichtbare Anzeige */
export const CONTACT_PHONE_DISPLAY = import.meta.env.VITE_CONTACT_PHONE_DISPLAY as string;

export const ADDRESS_STREET = import.meta.env.VITE_ADDRESS_STREET as string;
export const ADDRESS_ZIP = import.meta.env.VITE_ADDRESS_ZIP as string;
export const ADDRESS_CITY = import.meta.env.VITE_ADDRESS_CITY as string;

export const TAX_NUMBER = import.meta.env.VITE_TAX_NUMBER as string;

export const DOMAIN = import.meta.env.VITE_DOMAIN as string;
