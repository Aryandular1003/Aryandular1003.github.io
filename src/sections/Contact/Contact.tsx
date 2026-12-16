import { Mail } from 'lucide-react'
import { SplitView } from '../../components/EditorLayout/SplitView'
import { GithubMark, LinkedinMark } from '../../components/ui/BrandIcons'
import { ActionLink, Chip, Lens, PreviewFrame } from '../../components/ui/Primitives'
import { Reveal } from '../../components/ui/Reveal'
import { profile } from '../../data/profile'
import { contactRs } from '../../data/rustCode'

function Card({ icon, title, value, children }: { icon: React.ReactNode; title: string; value: React.ReactNode; children: React.ReactNode }) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-raised p-5">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-editor text-accent">{icon}</span>
        <h2 className="text-[16px] font-semibold">{title}</h2>
      </div>
      <p className="mt-4 min-h-[3rem] break-all font-mono text-[12.5px] leading-6 text-muted">{value}</p>
      <div className="mt-4">{children}</div>
    </article>
  )
}

function Preview() {
  const { email } = profile
  return (
    <PreviewFrame wide>
      <Reveal>
        <Lens>pub fn contact() · connect with me</Lens>
        <h1 className="text-3xl font-semibold tracking-tight">Let’s connect</h1>
        <p className="mt-2 max-w-[58ch] text-[15px] leading-7 text-muted">
          I’m always happy to talk about projects, problem solving and software. The best places to reach me are below.
        </p>
      </Reveal>

      <Reveal delay={0.07}>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          <Card icon={<LinkedinMark size={19} />} title="LinkedIn" value={profile.links.linkedin.replace('https://www.', '')}>
            <ActionLink href={profile.links.linkedin} variant="primary">
              Connect on LinkedIn
            </ActionLink>
          </Card>
          <Card icon={<GithubMark size={19} />} title="GitHub" value={`github.com/${profile.links.githubUsername}`}>
            <ActionLink href={profile.links.github} variant="primary">
              Follow on GitHub
            </ActionLink>
          </Card>
          <Card
            icon={<Mail size={19} aria-hidden />}
            title="Email"
            value={
              email ? (
                email
              ) : (
                <>
                  your.email@example.com <Chip tone="warn">placeholder</Chip>
                </>
              )
            }
          >
            {email ? (
              <ActionLink href={`mailto:${email}`} external={false} variant="primary" icon={<Mail size={15} aria-hidden />}>
                Send Email
              </ActionLink>
            ) : (
              <button
                type="button"
                disabled
                title="Email address not added yet"
                className="inline-flex items-center gap-2 rounded-md border border-dashed border-line px-3.5 py-2 font-mono text-[13px] text-faint disabled:cursor-not-allowed"
              >
                <Mail size={15} aria-hidden /> Send Email
              </button>
            )}
          </Card>
        </div>

        {!email && (
          <p className="mt-4 text-[13px] leading-6 text-faint">
            The email address hasn’t been added yet, so that action is switched off instead of pointing at a fake address.
          </p>
        )}
        <p className="mt-6 text-[13px] leading-6 text-faint">
          There’s no contact form here on purpose: a form without a working delivery backend would only pretend to send messages.
        </p>
      </Reveal>
    </PreviewFrame>
  )
}

export default function Contact() {
  return <SplitView fileName="contact.rs" lang="rust" source={contactRs()} preview={<Preview />} previewLabel="Contact" />
}
