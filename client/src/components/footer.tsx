export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg px-6 pt-11">
      <div className="relative z-10 mx-auto max-w-[1080px]">
        <div>
          <h3 className="mb-4 text-[13px] font-bold tracking-wide text-ink">
            FOR COMPANIES
          </h3>
          <ul className="mb-10 flex flex-col gap-3">
            <li>
              <a
                href="#about"
                className="text-[13.5px] text-muted hover:text-ink"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#how"
                className="text-[13.5px] text-muted hover:text-ink"
              >
                How it Works
              </a>
            </li>
            <li>
              <a
                href="#careers"
                className="text-[13.5px] text-muted hover:text-ink"
              >
                Careers
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-[18px] pb-7">
          <a href="#terms" className="text-[12.5px] text-muted underline">
            Terms &amp; Condition
          </a>
          <p className="text-[12.5px] text-muted">
            &copy;2025 StudExpress. All Rights Reserved.
          </p>
        </div>
      </div>

      <div
        className="pointer-events-none -mb-[40px] text-center text-[150px] leading-none font-extrabold tracking-[-4px] whitespace-nowrap text-ink/[0.06] select-none max-[900px]:-mb-[45px] max-[900px]:text-[90px] max-[600px]:-mb-[29px] max-[600px]:text-[58px]"
        aria-hidden="true"
      >
        StudExpress
      </div>
    </footer>
  );
}
