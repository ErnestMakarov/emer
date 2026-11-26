export default function HomeBottom() {
  return (
    <section className="relative isolate overflow-hidden bg-[#070d16] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-radial-[at_100%_100%] from-sky-900/20 to-transparent to-70%"
      />

      <svg
        viewBox="0 0 1440 440"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-50"
      >
        <path
          d="M-40 400C180 230 480 330 690 200S1120 150 1480 20"
          stroke="#346284"
          strokeWidth="1"
        />
      </svg>

      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
        <h2 className="text-[clamp(2rem,4.8vw,4.5rem)] leading-[1.05] font-semibold tracking-[-0.05em] text-[#eeede8]">
          Less to manage.
          <br />
          More to make.
        </h2>

        <p className="max-w-sm text-base leading-relaxed text-white/65 lg:text-lg">
          Start a project. Give it a few tasks.
          <br className="hidden lg:block" />
          {' '}Take the next step when you’re ready.
        </p>
      </div>
    </section>
  )
}