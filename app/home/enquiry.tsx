"use client";

import { useState, type FormEvent } from "react";
import { directMessage } from "./studio-content";

const fieldStyle = "w-full rounded-none border-b border-white/30 bg-transparent py-2 text-[#f3efea] focus-visible:outline-2 focus-visible:outline-offset-2";

export default function Enquiry() {
  const [kind, setKind] = useState("Private client");
  const [brief, setBrief] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const isPrivate = kind === "Private client";

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = Array.from(data, ([label, value]) => value.toString().trim() ? `${label}: ${value.toString().trim()}` : "").filter(Boolean);
    setBrief([`Enquiry: ${kind}`, ...lines].join("\n"));
    setCopyMessage("");
  }

  return (
    <form onSubmit={prepare} className="grid gap-5 text-sm">
      <label className="grid gap-1">
        Enquiry type
        <select className={fieldStyle} value={kind} onChange={(event) => { setKind(event.target.value); setBrief(""); }}>
          <option>Private client</option>
          <option>Brand, press or collaboration</option>
        </select>
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1">Name<input className={fieldStyle} name="Name" autoComplete="name" required /></label>
        <label className="grid gap-1">Email<input className={fieldStyle} name="Email" type="email" autoComplete="email" required /></label>
        <label className="grid gap-1">
          {isPrivate ? "Space type" : "Collaboration type"}
          <select className={fieldStyle} key={kind} name={isPrivate ? "Space type" : "Collaboration type"} required defaultValue="">
            <option value="" disabled>Select a type</option>
            {(isPrivate ? ["Home", "Commercial space", "Other"] : ["Product or supplier partnership", "Press or television", "Other"]).map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label className="grid gap-1">Location<input className={fieldStyle} name="Location" /></label>
        <label className="grid gap-1">Timeline<input className={fieldStyle} name="Timeline" /></label>
        <label className="grid gap-1">{isPrivate ? "Budget range" : "Scope or budget"}<input className={fieldStyle} name={isPrivate ? "Budget range" : "Scope or budget"} /></label>
      </div>
      <label className="grid gap-1">Tell us about it<textarea className={fieldStyle} name="Brief" rows={3} required /></label>
      <button type="submit" className="w-fit cursor-pointer rounded-full bg-[#f3efea] px-5 py-3 text-[#1a1918] hover:bg-[#dfbd91]">Prepare enquiry</button>
      {brief && (
        <div className="grid gap-3 border-t border-white/30 pt-4">
          <p>Copy your brief, then paste it into a message to the studio on Instagram.</p>
          <textarea aria-label="Prepared enquiry" className={fieldStyle} value={brief} readOnly rows={5} onFocus={(event) => event.currentTarget.select()} />
          <div className="flex flex-wrap gap-5">
            <button type="button" className="cursor-pointer underline underline-offset-4" onClick={async () => {
              try { await navigator.clipboard.writeText(brief); setCopyMessage("Copied"); }
              catch { setCopyMessage("Select the prepared enquiry to copy it manually."); }
            }}>Copy brief</button>
            <a className="underline underline-offset-4" href={directMessage}>Open Instagram messages ↗</a>
            <span role="status">{copyMessage}</span>
          </div>
        </div>
      )}
    </form>
  );
}
