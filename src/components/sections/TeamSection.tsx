import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { SECTION_TITLES } from '../../content/site';
import { TEAM_GROUPS, TEAM_MEMBERS, type TeamMember } from '../../content/team';
import { DuotonePlaceholder } from '../ui/DuotonePlaceholder';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';

function TeamFlipCard({ member }: { member: TeamMember }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`${member.name} — ${member.role}. Activate to flip card for contact details.`}
      className="group relative w-full text-left poster-card bg-cream text-charcoal p-4 min-h-[340px] flex flex-col justify-between focus-visible:outline-mustard"
    >
      {!flipped ? (
        <>
          <div>
            <DuotonePlaceholder
              label={member.role}
              spec={member.photoSpec}
              aspectClass="aspect-[4/4]"
              variant="charcoal-cream"
            />
            <div className="mt-3">
              <span className="inline-block bg-crimson px-2 py-0.5 text-[10px] font-bold tracking-[0.18em] text-cream uppercase">
                {member.group}
              </span>
              <h3 className="mt-1.5 font-display text-xl uppercase text-charcoal">
                {member.name}
              </h3>
              <p className="text-xs font-bold uppercase tracking-wider text-crimson">
                {member.role}
              </p>
              <p className="font-hindi text-sm text-charcoal/90" lang="hi">
                {member.roleHi}
              </p>
            </div>
          </div>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-crimson">
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            Flip Card
          </span>
        </>
      ) : (
        <div className="flex flex-1 flex-col justify-between bg-crimson text-cream border-2 border-charcoal p-4">
          <div>
            <span className="inline-block bg-mustard px-2 py-0.5 text-[10px] font-bold tracking-widest text-charcoal uppercase">
              DESK CARD · {member.department}
            </span>
            <h3 className="mt-3 font-display text-2xl uppercase text-mustard">
              {member.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-cream">“{member.quote}”</p>
            <p className="mt-4 border-t border-cream/30 pt-3 text-xs font-bold tracking-wider break-all text-mustard">
              {member.contactPlaceholder}
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-cream">
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            Flip Back
          </span>
        </div>
      )}
    </button>
  );
}

interface TeamSectionProps {
  compact?: boolean;
}

export function TeamSection({ compact = false }: TeamSectionProps) {
  const [group, setGroup] = useState<'ALL' | (typeof TEAM_GROUPS)[number]>('ALL');

  const visible = compact
    ? TEAM_MEMBERS.slice(0, 4)
    : group === 'ALL'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.group === group);

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      data-reveal="section"
      className="paper-surface relative border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            id="team-heading"
            eyebrow={SECTION_TITLES.team.eyebrow}
            title={SECTION_TITLES.team.title}
            subtitleHi={SECTION_TITLES.team.subtitleHi}
            tone="on-cream"
          />
          {compact && (
            <div className="mb-8">
              <PosterButton to="/team" variant="crimson" size="sm">
                Full Committee
              </PosterButton>
            </div>
          )}
        </div>

        {!compact && (
          <div className="mb-6 flex flex-wrap gap-2">
            {(['ALL', ...TEAM_GROUPS] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`border-2 border-charcoal px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] min-h-[42px] ${
                  group === g
                    ? 'bg-crimson text-cream shadow-[3px_3px_0_var(--charcoal)]'
                    : 'bg-cream text-charcoal hover:bg-mustard'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((member) => (
            <TeamFlipCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
