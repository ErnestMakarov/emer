import { useState } from 'react'
import { Link } from 'react-router'
import { CgProfile } from "react-icons/cg";
import {
  GoArrowRight,
  GoFileDirectory,
  GoPlus,
  GoSearch,
} from 'react-icons/go'

const projects = [
  {
    id: 1,
    name: 'Personal website',
    description: 'A space for my work and ideas.',
    tasks: 3,
  },
  {
    id: 2,
    name: 'Learn something new',
    description: 'A little practice, every day.',
    tasks: 5,
  },
]

export default function HomePreview() {
  const [search, setSearch] = useState('')

  const filteredProjects = projects.filter(project =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  )

  return (
    <section
      aria-labelledby="preview-title"
      className="bg-[#070d16] px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1240px]">
        <p className="mb-5 text-[10px] tracking-[0.25em] text-white/60 sm:mb-7 sm:text-xs">
          YOUR WORKSPACE
        </p>

        <div className="rounded-2xl border border-white/15 bg-linear-to-br from-[#101d2b]/80 to-[#0a1520]/60 p-5 sm:p-8 lg:p-12">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-white/80 sm:text-base">
              Workspace
            </p>

            <div
              aria-hidden="true"
              className="flex size-9 items-center justify-center rounded-full bg-blue-500/25 text-sm font-medium text-blue-100"
            >
               <CgProfile className='size-6' />
            </div>
          </div>

          <h2
            id="preview-title"
            className="mt-7 max-w-[18ch] text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.045em] text-[#eeede8] sm:mt-9"
          >
            Make something good.
          </h2>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-5">
            <div className="relative min-w-0 flex-1">
              <label htmlFor="preview-search" className="sr-only">
                Search example projects
              </label>

              <GoSearch
                size={19}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-white/45"
              />

              <input
                id="preview-search"
                type="search"
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Find a project..."
                autoComplete="off"
                className="min-h-12 w-full rounded-lg border border-white/20 bg-white/[0.03] py-3 pr-4 pl-11 text-base text-white outline-none transition-colors placeholder:text-white/40 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20"
              />
            </div>

            <Link
              to="/workspace/main"
              className="flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-linear-to-r from-cyan-500 to-blue-500/20 text-white px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              <GoPlus size={19} aria-hidden="true" />
              New project
            </Link>
          </div>

          <ul className="mt-5 divide-y divide-white/10 border-b border-white/10 sm:mt-7">
            {filteredProjects.map(project => (
              <li key={project.id}>
                <Link
                  to="/workspace/main"
                  className="group flex items-center gap-3 rounded-lg px-1 py-5 transition-colors hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-blue-400 sm:gap-5 sm:px-2 sm:py-7"
                >
                  <GoFileDirectory
                    size={25}
                    aria-hidden="true"
                    className="shrink-0 text-blue-400"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-medium tracking-[-0.02em] text-white/90 sm:text-lg">
                      {project.name}
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-white/50">
                      {project.description}
                    </p>

                    <p className="mt-2 text-xs text-white/40 sm:hidden">
                      {project.tasks} tasks
                    </p>
                  </div>

                  <p className="hidden shrink-0 text-sm text-white/45 sm:block">
                    {project.tasks} tasks
                  </p>

                  <GoArrowRight
                    size={22}
                    aria-hidden="true"
                    className="shrink-0 text-white/65 transition-transform group-hover:translate-x-1 motion-reduce:transform-none sm:ml-3"
                  />
                </Link>
              </li>
            ))}
          </ul>

          {filteredProjects.length === 0 && (
            <p
              role="status"
              className="py-10 text-center text-sm text-white/50"
            >
              No projects found. Try another name.
            </p>
          )}

          <p className="mt-6 text-right text-xs text-white/40 sm:mt-8 sm:text-sm">
            Small steps count.
          </p>
        </div>
      </div>
    </section>
  )
}