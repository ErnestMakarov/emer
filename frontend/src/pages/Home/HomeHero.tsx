import BgLine from '../../../src/assets/HomeBg-line.png'
import { GoArrowUpRight } from 'react-icons/go'
import { Link } from 'react-router'

export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#070d16] bg-radial-[at_95%_0%] from-blue-600/20 to-transparent to-65% px-5 pt-32 pb-16 sm:px-8 sm:pt-40 sm:pb-24 lg:px-12 lg:pt-44">
      <div
        aria-hidden="true"
        className="hero-dots-up pointer-events-none absolute -right-20 top-24 opacity-50"
      />

      <div className="relative mx-auto max-w-[1240px]">
        <div className="relative z-10 flex items-center justify-between gap-6 text-[10px] tracking-[0.18em] text-white/65 sm:text-xs">
          <p>A QUIETER PLACE TO GET THINGS DONE</p>

          <p className="hidden shrink-0 items-center gap-5 sm:flex">
            <span className="h-px w-12 bg-white/25" />
            IDEA → ACTION
          </p>
        </div>

        <div className="relative mt-10 sm:mt-14">
          <img
            src={BgLine}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 z-0 h-auto w-[112%] max-w-none -translate-x-1/2 select-none opacity-65"
          />

          <h1 className="relative z-10 text-[clamp(2.25rem,8.8vw,7.5rem)] leading-[1.05] font-semibold tracking-[-0.055em] text-[#eeede8]">
            <span className="block">
              A little less noise.
            </span>

            <span className="block text-center">
              A little more
            </span>

            <span className="block text-right text-[1.2em]">
              progress.
            </span>
          </h1>

          <p className="relative z-10 mt-12 text-right text-[9px] tracking-[0.25em] text-white/50 sm:mt-20 sm:text-xs">
            ONE STEP AT A TIME
          </p>
        </div>

        <div className="relative z-10 mt-10 flex flex-col gap-7 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <p className="text-base leading-relaxed tracking-[-0.02em] text-white/70 sm:text-lg lg:text-2xl">
            Your projects, tasks and ideas.
            <br />
            Together in one calm space.
          </p>

          <Link
            to="/workspace/main"
            className="flex min-h-13 w-full shrink-0 items-center justify-center gap-3 rounded-lg bg-[#eeede8] px-6 py-3 text-sm font-semibold text-[#070d16] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:w-auto sm:text-base"
          >
            Open workspace
            <GoArrowUpRight size={21} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hero-dots-bottom pointer-events-none absolute -bottom-32 -left-64 -z-10 opacity-30"
      />
    </section>
  )
}