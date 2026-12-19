"use client";

import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { directMessage, services } from "../home/studio-content";

export default function Brief() {
  const serviceId = useSearchParams().get("service");
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState<"ready" | "copied" | "manual">("ready");
  const preview = useRef<HTMLTextAreaElement>(null);
  const container = useRef<HTMLDivElement>(null);

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) || "").trim();
    const name = read("name");
    const service = read("service");
    const location = read("location");
    const timing = read("timing");
    const details = read("details");
    setBrief([
      `Hello Keagile Design Studio, I’m ${name}.`,
      `I’d like to discuss ${service === "Unsure" ? "a project" : service.toLowerCase()}${location ? " in " + location : ""}.`,
      details, timing && `Ideal timing: ${timing}`,
    ].filter(Boolean).join("\n\n"));
    setCopied("ready");
    requestAnimationFrame(() => {
      container.current?.scrollIntoView({ block: "start" });
      preview.current?.focus({ preventScroll: true });
    });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied("copied");
    } catch {
      preview.current?.select();
      setCopied("manual");
    }
  }

  return (
    <div className="brief" ref={container}>
      <form onSubmit={review} hidden={!!brief}>
        <h2>Project brief</h2>
        <label>Your name<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={70} /></label>
        <label>Service
          <select name="service" defaultValue={serviceId !== null ? services[Number(serviceId)]?.[0] ?? "Unsure" : "Unsure"}>
            <option value="Unsure">I’m not sure yet</option>
            {services.map(([service]) => <option key={service}>{service}</option>)}
          </select>
        </label>
        <label>Town or suburb <span>(optional)</span><input name="location" autoComplete="address-level2" maxLength={80} /></label>
        <label>Ideal timing <span>(optional)</span><input name="timing" placeholder="For example, this winter" maxLength={60} /></label>
        <label>What would you like to change?
          <textarea name="details" required rows={4} maxLength={580} placeholder="Which room are you working on? How do you use it?" onChange={(event) => event.target.setCustomValidity(event.target.value.trim() ? "" : "Tell us a little about the space.")} />
        </label>
        <button className="solid-button" type="submit">Review my brief <ArrowRight size={18} /></button>
      </form>
      {brief && (
        <div className="review">
          <h2>Your brief</h2>
          <p>Nothing has been sent yet. Copy the text, open Instagram and paste it into your message.</p>
          <textarea ref={preview} aria-label="Your project brief" value={brief} rows={10} readOnly />
          <button className="solid-button" onClick={copy}>
            {copied === "copied" ? <>Brief copied <Check size={18} /></> : <>Copy brief <Copy size={18} /></>}
          </button>
          <div role="status">{copied === "manual" && "The text is selected. Use your device’s Copy command."}</div>
          <a className="action" href={directMessage} target="_blank" rel="noreferrer">Open Instagram <ArrowUpRight size={18} /></a>
          <button className="back" onClick={() => setBrief("")}><ArrowLeft size={16} /> Edit details</button>
        </div>
      )}
    </div>
  );
}
