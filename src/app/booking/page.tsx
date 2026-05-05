import type { Metadata } from "next";
import BookingClient from "./BookingClient";

export const metadata: Metadata = {
  title: "Réserver un Projet | Webworks & Consulting",
  description: "Planifiez votre prochaine solution digitale avec nos experts. Consultation gratuite en moins de 24h.",
  openGraph: {
    title: "Réserver un Projet | Webworks & Consulting",
    description: "Lancez votre transformation digitale dès aujourd'hui.",
  },
};

export default function Booking() {
  return <BookingClient />;
}
