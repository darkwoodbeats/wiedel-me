// Wiedel.me brand marks, the same as on wiedel.me: the chrome WIEDEL with the cyan brush ".me" over the foot of the L,
// the W mark, and the "Designed and built by Wiedel.me" credit (W mark on the text baseline).

export function Wordmark({ size = 20 }: { size?: number }) {
  return (
    <a href="https://wiedel.me" target="_blank" rel="noopener" className="wordmark" style={{ fontSize: size }} aria-label="Wiedel.me">
      <span className="wordmark-word">Wiedel</span>
      <span className="wordmark-brush">.me</span>
    </a>
  );
}

export function WMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="28.13 72.69 169.21 100.35" fill="currentColor" className={className} aria-hidden>
      <polygon points="67.61 72.69 28.13 72.69 86.07 173.04 105.81 138.85 71.07 78.69 67.61 72.69" />
      <polygon points="144.01 72.69 81.46 72.69 139.4 173.04 197.34 72.69 144.01 72.69" />
    </svg>
  );
}

export function Credit({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs text-faint ${className}`}>
      <span className="whitespace-nowrap">
        <WMark className="mr-1.5 inline h-[0.6rem] w-auto align-baseline text-muted" />
        Designed and built by{" "}
        <a href="https://wiedel.me" target="_blank" rel="noopener" className="font-semibold text-muted hover:text-ink">
          Wiedel.me
        </a>
      </span>
    </p>
  );
}
