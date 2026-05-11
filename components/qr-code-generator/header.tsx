export function Header() {
  return (
    <header className="flex flex-col items-center gap-8 text-center">
      <div className="flex items-center gap-3">
        <svg
          viewBox="0 0 256 222"
          width="28"
          height="24"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Vercel"
        >
          <path fill="currentColor" d="m128 0 128 221.705H0z" />
        </svg>
        <span className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
          QR Generator
        </span>
      </div>
      <div className="max-w-md space-y-3">
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Create Branded QR Codes
        </h1>
        <p className="text-pretty text-base leading-relaxed text-muted-foreground">
          Generate Vercel-branded QR codes for your apps and v0 creations.
          Paste your URL and get a shareable QR code instantly.
        </p>
      </div>
    </header>
  );
}
