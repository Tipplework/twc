import { useState, type FormEvent } from "react";
import { Shell } from "@/components/site/Shell";
import { fallbackSettings } from "@/lib/cms/fallback";
import { copy } from "@/lib/cms/refresh";
import { usePage, usePageSeo, useSiteSettings } from "@/lib/cms/usePublic";

export default function Contact() {
  usePageSeo("/contact");
  const settings = useSiteSettings(fallbackSettings);
  const page = usePage("/contact");
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) || "");
    const body = `Name: ${field("name")}\nEmail: ${field("email")}\nPhone: ${field("phone")}\n\n${field("message")}`;
    window.location.href = `mailto:${settings.email}?subject=${encodeURIComponent("New project — " + field("name"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Shell invite={false}>
      <section className="contact" data-head="light" data-flat="">
        <div className="contact-lead">
          <h1>{copy(page?.content?.headline, "Let’s make something worth talking about.")}</h1>
          <p>{copy(page?.content?.intro, "A new brand, a stubborn problem or an idea that will not leave you alone. Tell us where you are and we will take it from there.")}</p>
          <address>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
            <a href={settings.phone_href}>{settings.phone}</a>
            <a href={settings.instagram_contact} target="_blank" rel="noopener noreferrer">{settings.instagram_handle}</a>
            <span>{settings.address}</span>
          </address>
        </div>
        <form onSubmit={submit}>
          <label htmlFor="name">Your name</label><input id="name" name="name" type="text" autoComplete="name" />
          <label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" />
          <label htmlFor="phone">Phone (optional)</label><input id="phone" name="phone" type="tel" autoComplete="tel" />
          <label htmlFor="message">What’s on your mind?</label><textarea id="message" name="message" required rows={4} />
          <button type="submit" className="button is-solid">Prepare email</button>
          <p role="status">{sent ? `Your email app should now be open with the message ready to send. If it isn’t, write to ${settings.email}.` : "This opens your email app with the message filled in."}</p>
        </form>
      </section>
    </Shell>
  );
}
