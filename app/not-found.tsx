import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="inner">
      <div className="page-heading">
        <div><p className="kicker">404</p><h1 className="display">Room <em>not found.</em></h1></div>
        <Link className="action" href="/"><ArrowLeft size={18} /> Back to the studio</Link>
      </div>
    </div>
  );
}
