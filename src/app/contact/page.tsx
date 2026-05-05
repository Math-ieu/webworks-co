import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contactez-nous | Webworks & Consulting",
  description: "Prêt à lancer votre projet ? Contactez notre équipe d'experts pour une consultation gratuite.",
  openGraph: {
    title: "Contactez-nous | Webworks & Consulting",
    description: "Parlons de votre prochain projet digital.",
  },
};

export default function Contact() {
  return <ContactClient />;
}
