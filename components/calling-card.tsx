import { CardSection } from '@/components/card-section'
import { ThemeToggle } from '@/components/theme-toggle'

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'C++',
  'Office Scripts',
  'Power Automate',
  'Microsoft Office (Excel and Word)',
  'Google Apps Scripts',
  'Google Drive',
  'SQL',
  'Troubleshooting',
]

const contacts = [
  {
    label: 'Email',
    value: 'moranmi5@msu.edu',
    href: 'mailto:moranmi5@msu.edu',
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/michael-moran-916b871a5',
    href: 'https://linkedin.com/in/michael-moran-916b871a5',
    external: true,
  },
]

export function CallingCard() {
  return (
    <main className="animate-card-rise flex w-full max-w-2xl flex-col gap-7 rounded-md border border-border bg-card px-8 py-10 text-card-foreground shadow-[0_1px_0_var(--border),0_18px_40px_-24px_var(--shadow)] sm:p-12">
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Calling card
          </p>
          <ThemeToggle />
        </div>
        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Michael Moran
        </h1>
        <p className="text-pretty text-lg leading-relaxed">
          Computer Science Graduate from Michigan State University specializing
          in Full-Stack Software Development, Automation, and practical AI/LLM
          integration.
        </p>
      </header>

      <CardSection id="experience" title="Experience">
        <p className="text-pretty leading-relaxed">
          Support Systems Specialist at RSC Mechanical.
        </p>
      </CardSection>

      <CardSection id="technical" title="Technical background">
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded border border-border px-2.5 py-0.5 font-mono text-sm"
            >
              {skill}
            </li>
          ))}
        </ul>
      </CardSection>

      <CardSection id="upcoming" title="Interests & upcoming">
        <p className="text-pretty leading-relaxed">
          Passionate about building and developing durable tools with and
          without the use of AI workflows. Planning upcoming projects like a
          custom personal website, built with no use of LLMs, and an
          interactive pixel art painter.
        </p>
      </CardSection>

      <CardSection id="reach" title="How to reach me">
        <ul className="flex flex-col gap-2.5">
          {contacts.map((contact) => (
            <li key={contact.label}>
              <a
                href={contact.href}
                {...(contact.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="group flex items-baseline justify-between gap-4 break-all border-b border-dashed border-border py-2.5 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="shrink-0">{contact.label}</span>
                <span className="text-right font-mono text-sm underline-offset-4 group-hover:underline group-focus-visible:underline">
                  {contact.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </CardSection>

      <footer className="text-pretty border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
        Note: GenAI/LLMs were used in the making of this site. Built as a v0
        and Vercel AI experiment.
      </footer>
    </main>
  )
}
