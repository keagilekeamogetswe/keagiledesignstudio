import { Weave } from "../../home/brand";

export default function LoadingProject() {
  return (
    <div role="status" className="grid min-h-svh place-content-center justify-items-center gap-6">
      <Weave className="w-16 text-[var(--accent-strong)] motion-safe:animate-pulse" />
      <p className="label">Opening project</p>
    </div>
  );
}
