import { Suspense } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { directMessage } from "../home/studio-content";
import Brief from "./brief";

export const metadata = { title: "Project enquiries" };

export default function EnquirePage() {
  return (
    <div className="inner">
      <div className="enquiry">
        <div>
          <p className="kicker">Project enquiries</p>
          <h1 className="display">Tell us about<br /><em>your space.</em></h1>
          <p className="copy">Put together a short brief here, then send it to us in an Instagram message. You can attach photos there too.</p>
          <a className="action" href={directMessage}>Message us directly <ArrowUpRight size={18} /></a>
          <div className="page-image"><Image src="/studio/swatches.jpg" alt="Choosing fabrics for a room" fill sizes="(min-width: 761px) 38vw, 88vw" /></div>
        </div>
        <Suspense fallback={<p role="status">Preparing the brief…</p>}><Brief /></Suspense>
      </div>
    </div>
  );
}
