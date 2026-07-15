"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import { TriangleGraphic } from "@/components/triangle-graphic"
import { ExternalLink, Github, Linkedin } from "lucide-react"

const works = [
  {
    name: "Project Alpha",
    description: "Real-time ray tracing renderer built with Vulkan",
    tech: ["C++", "Vulkan", "GLSL"],
    link: "#",
  },
  {
    name: "Shader Playground",
    description: "Interactive WebGL shader editor and visualizer",
    tech: ["TypeScript", "WebGL", "GLSL"],
    link: "#",
  },
  {
    name: "GPU Particles",
    description: "Compute shader particle system with physics simulation",
    tech: ["Rust", "wgpu", "WGSL"],
    link: "#",
  },
  {
    name: "Graphics Lab",
    description: "Research Engineer, 2023 – Present",
    tech: [],
    link: "#",
    isWork: true,
  },
  {
    name: "RenderTech",
    description: "Graphics Programmer, 2021 – 2023",
    tech: [],
    link: "#",
    isWork: true,
  },
  {
    name: "VisualSoft",
    description: "Software Developer, 2019 – 2021",
    tech: [],
    link: "#",
    isWork: true,
  },
]

export function PortfolioContent() {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <div className="fixed top-0 right-0">
        <ThemeToggle />
      </div>
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24 leading-7">
        <header className="mb-12 text-center">
          <h1 className="md:text-5xl font-serif lg:text-5xl tracking-[0.2em] mt-[-30px] leading-8 text-center text-4xl font-bold ml-[60px]">
            KALOYAN GANTCHEV
          </h1>

          <p className="text-sm italic font-medium text-muted-foreground mt-[18px] py-[px] leading-3 tracking-wider mb-[-4px]">
            {"kaloyangantchev@gmail.com"}
          </p>

          <div className="mt-4 flex items-center justify-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground transition-colors hover:text-muted-foreground"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5 ml-[3px]" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground transition-colors hover:text-muted-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-1.5 border-foreground px-3 py-1.5 text-sm transition-colors hover:bg-foreground hover:text-background tracking-normal border-2 border-double rounded-xs ml-[-9px]"
            >
              CV (English)
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 border-foreground px-3 py-1.5 transition-colors hover:bg-foreground hover:text-background text-sm tracking-normal border-2 border-double rounded-xs"
            >
              CV (German)
            </a>
          </div>
        </header>

        <section className="mb-16 flex justify-center">
          <TriangleGraphic />
        </section>

        <section className="ml-0 leading-6">
          <h2 className="text-center text-sm tracking-widest text-muted-foreground mb-8 mt-[-35px]">
            -- Projects / Work --
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px] ml-0 pl-0 mt-[-20px]">
            {works.map((work) => (
              <a key={work.name} href={work.link} className="group block">
                <div className="flex items-start justify-between gap-2 leading-7">
                  <span className="font-medium">{work.name}</span>
                  <ExternalLink className="mt-1 h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{work.description}</p>
                {work.tech && work.tech.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {work.tech.map((t) => (
                      <span key={t} className="text-xs text-muted-foreground/70">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
