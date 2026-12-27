"use client";

import { useState, type FormEvent } from "react";
import { contact, site } from "@/content";
import { Icon } from "./icon";
import { Ring } from "./ring";

// shortcut: opens the visitor's email app instead of sending from a server; switch to an API route once you have an email service.
function openEmail(subject: string, body: string) {
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function RollingField({ name, label, options, late }: { name: string; label: string; options: string[]; late?: boolean }) {
  return (
    <div className="ask-line">
      <label htmlFor={`f-${name}`}>{label}</label>
      <span className="blank">
        <input id={`f-${name}`} name={name} type="text" required maxLength={600} autoComplete="off" placeholder={options[0]} />
        <span className={late ? "roll roll-late" : "roll"} aria-hidden="true">
          <span className="roll-list">
            {/* The first option repeats at the end so the loop has no visible jump. */}
            {[...options, options[0]].map((option, i) => (
              <span key={i}>{option}</span>
            ))}
          </span>
        </span>
      </span>
    </div>
  );
}

export function EnquiryForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    openEmail(
      "Project enquiry",
      `Hi ${site.firstName}, I run ${data.get("runs")}.\nI want your help with ${data.get("wants")}.\nReach me at ${data.get("email")}.`,
    );
    setSent(true);
  }

  if (sent) {
    return (
      <div className="ask-form ask-done" role="status">
        <Ring className="ask-done-ring" />
        <p className="ask-done-t">Almost there.</p>
        <p>
          Your email app should have opened with your note. Press send there. If nothing opened, write to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <button className="btn btn-ghost btn-sm" type="button" onClick={() => setSent(false)}>
          Write another note
        </button>
      </div>
    );
  }

  return (
    <form className="ask-form" onSubmit={submit}>
      <RollingField name="runs" label={`Hi ${site.firstName}, I run`} options={contact.runs} />
      <RollingField name="wants" label="I want your help with" options={contact.wants} late />
      <div className="ask-end">
        <div className="ask-line">
          <label htmlFor="f-email">Reach me at</label>
          <span className="blank">
            <input id="f-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@yourshop.com" />
          </span>
        </div>
        <button className="btn btn-open btn-lg" type="submit">
          Work with me <Icon name="arrow" className="i" />
        </button>
      </div>
    </form>
  );
}

export function SubscribeForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openEmail("Subscribe me", `Please add ${new FormData(event.currentTarget).get("email")} to your list.`);
    setSent(true);
  }

  if (sent) {
    return (
      <p className="letter-done" role="status">
        Your email app should have opened. Press send there and you are on the list.
      </p>
    );
  }

  return (
    <form className="letter-fields" onSubmit={submit}>
      <div className="letter-to">
        <label className="mono" htmlFor="s-email">To</label>
        <input id="s-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@yourshop.com" />
      </div>
      <button className="btn btn-dusk" type="submit">
        <Icon name="mail" className="i" /> Subscribe
      </button>
    </form>
  );
}
