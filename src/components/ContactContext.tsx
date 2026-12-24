"use client";

import { createContext, useContext, useState } from "react";
import ContactModal from "./ContactModal";

interface ContactContextValue {
  openContact: (subject?: string) => void;
}

const ContactContext = createContext<ContactContextValue>({
  openContact: () => {},
});

export function useContact() {
  return useContext(ContactContext);
}

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [subject, setSubject] = useState<string | undefined>(undefined);

  const openContact = (topic?: string) => {
    setSubject(topic);
    setIsOpen(true);
  };

  return (
    <ContactContext.Provider value={{ openContact }}>
      {children}
      <ContactModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        subject={subject}
      />
    </ContactContext.Provider>
  );
}
