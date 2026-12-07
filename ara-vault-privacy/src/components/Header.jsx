export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-mist-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2 4 5.5V11c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V5.5L12 2Z"
                stroke="#8FAEFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M9 12.2 11.1 14.3 15.3 10"
                stroke="#8FAEFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-[17px] font-semibold tracking-tight text-navy-900">
            ARA Vault
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-ink-700 md:flex">
          <a href="#top" className="transition-colors hover:text-navy-900">Product</a>
          <a href="#security" className="transition-colors hover:text-navy-900">Security</a>
          <a href="#contact-us" className="transition-colors hover:text-navy-900">Contact</a>
        </nav>

        <a
          href="#contact-us"
          className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600"
        >
          Talk to us
        </a>
      </div>
    </header>
  )
}
