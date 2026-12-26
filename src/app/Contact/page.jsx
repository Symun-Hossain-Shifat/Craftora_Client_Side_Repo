"use client";

import { useState } from "react";
import Image from "next/image";
import contact from "../../Assets/Contact.jpg";

const FACEBOOK_URL = "https://www.facebook.com/p/Craftora-61596342392834/";
const EMAIL = "saymonshifat569625@gmail.com";
const PHONE = "+880 1619050716";
const PHONE_DIGITS = PHONE.replace(/\D/g, "");
const ADDRESS = "Rampura, Dhaka, Bangladesh";
const HOURS = "Sat – Thu, 10:00 AM – 8:00 PM";

const TOPICS = {
  order: "Place an order",
  custom: "Custom order",
  wholesale: "Bulk / wholesale",
  other: "Something else",
};

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600";

const PANEL = "rounded-2xl border border-amber-900/10 bg-white shadow-sm";

const INPUT =
  "w-full rounded-xl border border-amber-900/20 bg-white px-4 py-3 text-base text-amber-950 placeholder:text-amber-900/50 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/30 sm:text-sm";

const Icon = ({ children }) => (
  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const CONTACT_CARDS = [
  {
    title: "Message on Facebook",
    value: "DM us to order",
    href: FACEBOOK_URL,
    external: true,
    icon: (
      <Icon>
        <path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z" />
      </Icon>
    ),
  },
  {
    title: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: (
      <Icon>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </Icon>
    ),
  },
  {
    title: "Phone",
    value: PHONE,
    href: `tel:+${PHONE_DIGITS}`,
    icon: (
      <Icon>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
      </Icon>
    ),
  },
  {
    title: "Location",
    value: ADDRESS,
    icon: (
      <Icon>
        <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </Icon>
    ),
  },
];

const FAQS = [
  {
    q: "How can I place an order?",
    a: "Send us a message on our Facebook page with the product you like, and we will confirm the price, delivery and payment details with you.",
  },
  {
    q: "Do you take custom orders?",
    a: "Yes. Tell us the product, size, colour and quantity you need, and we will let you know if we can make it.",
  },
  {
    q: "Are your products really handmade?",
    a: "Yes. Every Craftora creation is handmade from natural jute fibers, so each piece is a little bit unique.",
  },
];

function Field({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function ContactPage() {
  // The WhatsApp link for the last submitted message
  const [chatUrl, setChatUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key) => String(data.get(key) ?? "").trim();

    const text = [
      `Name: ${get("name")}`,
      `Contact: ${get("contact")}`,
      `Topic: ${TOPICS[get("topic")]}`,
      "",
      get("message"),
    ].join("\n");

    const url = `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(text)}`;
    setChatUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="bg-[#fbf6ee] text-amber-950">
      {/* Hero */}
      <section className="relative isolate overflow-hidden px-4 pb-20 pt-16 text-center text-white sm:pb-28 sm:pt-24">
        <Image src={contact} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" placeholder="blur" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[#23160a]/65" />

        <h1 className="text-3xl font-extrabold sm:text-5xl">Contact Us</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-amber-50/90 sm:text-base">
          Have a question, a custom order idea, or want to buy something? We would love to hear from you.
        </p>
      </section>

      {/* Contact cards */}
      <section aria-label="Ways to reach us" className="relative mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_CARDS.map((card) => {
            const Tag = card.href ? "a" : "div";
            const linkProps = card.href
              ? {
                  href: card.href,
                  ...(card.external && { target: "_blank", rel: "noopener noreferrer" }),
                }
              : {};
            const hover = card.href
              ? `transition hover:shadow-md motion-safe:hover:-translate-y-1 ${FOCUS_RING}`
              : "";

            return (
              <li key={card.title}>
                <Tag {...linkProps} className={`flex h-full flex-col p-6 ${PANEL} ${hover}`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-900 text-amber-50">
                    {card.icon}
                  </span>
                  <h2 className="mt-4 text-sm font-semibold text-amber-800">{card.title}</h2>
                  <p className="mt-1 break-words text-base font-medium">{card.value}</p>
                </Tag>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Form + side info */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className={`p-6 sm:p-8 lg:col-span-3 ${PANEL}`}>
          <h2 className="text-2xl font-bold">Send us a message</h2>
          <p className="mt-1 text-sm text-amber-900/70">
            Fill in the form, then press send in WhatsApp to deliver it.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Your name">
                <input id="name" name="name" type="text" required maxLength={80} autoComplete="name" placeholder="Your full name" className={INPUT} />
              </Field>
              <Field id="contact" label="Email or phone">
                <input id="contact" name="contact" type="text" required maxLength={100} placeholder="you@example.com or 01XXXXXXXXX" className={INPUT} />
              </Field>
            </div>

            <Field id="topic" label="What is this about?">
              <select id="topic" name="topic" defaultValue="order" className={INPUT}>
                {Object.entries(TOPICS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="message" label="Message">
              <textarea id="message" name="message" rows={5} required maxLength={1000} placeholder="Tell us which product you are interested in..." className={INPUT} />
            </Field>

            <button
              type="submit"
              className={`w-full rounded-full bg-amber-900 px-6 py-3 text-sm font-semibold text-amber-50 transition hover:bg-amber-800 sm:w-auto ${FOCUS_RING}`}
            >
              Continue on WhatsApp
            </button>

            <div role="status">
              {chatUrl && (
                <p className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800">
                  Your message is ready. Press send in WhatsApp to finish. If it did not open,{" "}
                  <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                    open WhatsApp here
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </div>

        <aside className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl bg-amber-900 p-6 text-amber-50 sm:p-8">
            <h2 className="text-xl font-bold">Prefer to order on Facebook?</h2>
            <p className="mt-2 text-sm text-amber-100/90">
              Send us a direct message on our Facebook page with the product you like.
            </p>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 inline-block rounded-full bg-amber-50 px-6 py-3 text-sm font-semibold text-amber-950 transition hover:bg-amber-200 ${FOCUS_RING}`}
            >
              DM to Order
            </a>
          </div>

          <div className={`p-6 sm:p-8 ${PANEL}`}>
            <h2 className="text-lg font-bold">Working hours</h2>
            <p className="mt-2 text-sm text-amber-900/80">{HOURS}</p>
            <p className="mt-4 text-sm text-amber-900/70">Eco-friendly, unique and made with love.</p>
          </div>
        </aside>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
        <h2 className="text-center text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-6 space-y-3">
          {FAQS.map((item) => (
            <details key={item.q} className={`group p-4 ${PANEL}`}>
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden ${FOCUS_RING}`}>
                {item.q}
                <span aria-hidden="true" className="text-xl text-amber-800 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-amber-900/80">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}