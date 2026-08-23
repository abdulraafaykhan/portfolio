import { AVATAR, LINKS } from '@/data';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {AVATAR.name}
      </h1>
      <div className="flex flex-col gap-3">
        <span className="inline-flex">
          <a
            href="https://www.linkedin.com/in/abdul-raafay-khan/"
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for work
          </a>
        </span>
        <p className="text-lg text-muted-foreground">
          AI/ML Engineer, Data Scientist, Agentic Systems and automation
          enthusiast. Always driven by curiosity.
        </p>
        <p className="text-sm text-muted-foreground">
          Based in Mumbai, India 🇮🇳
        </p>
      </div>

      <p className="max-w-2xl text-base leading-7 text-foreground/90">
        Passionate about making AI systems that are genuinely useful, not
        just technically impressive. Focused on agentic pipelines,
        intelligent automation, and the full-stack work needed to get them
        in front of real users. My main goal is to close the gap between AI
        research and working software.
      </p>

      <div className="flex flex-wrap gap-2">
        {LINKS.map((link) => (
          <Button key={link.title} asChild variant="outline" size="sm">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <link.icon />
              {link.title}
            </a>
          </Button>
        ))}
      </div>
    </div>
  );
}
