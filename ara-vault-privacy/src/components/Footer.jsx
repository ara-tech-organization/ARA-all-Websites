export default function Footer({ meta }) {
  return (
    <footer className="border-t border-mist-200 bg-white">
      <div className="mx-auto max-w-content px-6 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2 4 5.5V11c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V5.5L12 2Z"
                  stroke="#8FAEFF"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-sm font-semibold text-navy-900">{meta.product}</span>
          </div>

          <p className="text-[13px] leading-relaxed text-ink-500">
            © {new Date().getFullYear()} {meta.company}. All rights reserved.
          </p>

          <div className="flex gap-6 text-[13px] font-medium text-ink-500">
            <a href="#top" className="hover:text-navy-900">Privacy policy</a>
            <a href="#contact-us" className="hover:text-navy-900">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
