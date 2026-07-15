import { TriangleGraphic } from "@/components/triangle-graphic";
import { GitHubMark, LinkedInMark } from "@/components/social-icons";
import { profile, socialLinks } from "@/lib/site-data";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24 leading-7">
        <header className="mb-12 flex flex-col items-center text-center space-y-3 max-w-xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif lg:text-5xl tracking-[0.18em] leading-tight font-bold md:whitespace-nowrap">
            {profile.name.toUpperCase()}
          </h1>

          <p className="text-sm font-medium text-muted-foreground tracking-wider">
            {profile.title}
          </p>

          <a
            className="text-sm italic font-medium text-muted-foreground tracking-wider transition-colors hover:text-foreground"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
          </a>

          <div className="mt-4 flex items-center justify-center gap-4">
            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground transition-colors hover:text-muted-foreground"
                aria-label={label}
              >
                {label === "GitHub" ? (
                  <GitHubMark className="h-5 w-5" />
                ) : (
                  <LinkedInMark className="h-5 w-5" />
                )}
              </a>
            ))}
          </div>
        </header>

        <section className="mb-14 flex justify-center">
          <TriangleGraphic />
        </section>

        <p className="home-intro">{profile.intro}</p>
      </div>
    </main>
  );
}
