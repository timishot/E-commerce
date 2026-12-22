import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="sheet">
      <h1>Say something</h1>
      <p>Ask about a size, a shirt or the website. Any volume is fine.</p>
      <ContactForm />
    </div>
  );
}
