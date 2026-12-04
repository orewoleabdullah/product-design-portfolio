import React from 'react';
import { Award, ExternalLink, GraduationCap, Users } from 'lucide-react';
import {
  AWARDS_VOLUNTEERING,
  CAMPUS_LEADERSHIP,
  EDUCATION_CERTS,
  type ExperienceItem,
} from '../data/portfolio';
import { Reveal } from './Reveal';

function ExperienceRow({ item }: { item: ExperienceItem }) {
  return (
    <div className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4">
      <div className="min-w-0">
        <h4 className="text-[15px] sm:text-base font-semibold text-white">
          {item.role}
        </h4>
        <p className="text-sm text-[#A3A3A3] mt-0.5">{item.organization}</p>
        {item.detail && (
          <p className="text-xs sm:text-[13px] text-[#A3A3A3] mt-1.5 leading-relaxed">
            {item.detail}
          </p>
        )}
        {item.linkUrl && (
          <a
            href={item.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#FF5A1F] hover:text-[#E04E18] mt-2 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded"
          >
            <span>{item.linkLabel || 'View Credential'}</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        )}
      </div>

      <span className="text-xs sm:text-[13px] text-[#FF5A1F] font-medium font-mono-tabular whitespace-nowrap shrink-0">
        {item.period}
      </span>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#080808] py-20 sm:py-24 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal variant="heading" className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#FF5A1F] mb-2">
            Background
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white [text-wrap:balance]">
            Experience, Leadership &amp; Education
          </h2>
          <p className="mt-3 text-[#A3A3A3] text-base leading-relaxed">
            Campus community leadership, engineering challenge wins, and formal studies in Computer Science &amp; Mathematics at OAU.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Left Column: Leadership + Awards & Volunteering */}
          <div className="space-y-6">
            <Reveal variant="heading" className="glass-surface rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                  <Users className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  Campus Involvement &amp; Leadership
                </h3>
              </div>

              <div className="divide-y divide-white/[0.08]">
                {CAMPUS_LEADERSHIP.map((item, idx) => (
                  <Reveal
                    key={item.id}
                    variant="timeline"
                    delayMs={idx * 75}
                    className="py-4 first:pt-0 last:pb-0"
                  >
                    <ExperienceRow item={item} />
                  </Reveal>
                ))}
              </div>
            </Reveal>

            <Reveal
              variant="heading"
              delayMs={75}
              className="glass-surface rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                  <Award className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  Awards &amp; Volunteering
                </h3>
              </div>

              <div className="divide-y divide-white/[0.08]">
                {AWARDS_VOLUNTEERING.map((item, idx) => (
                  <Reveal
                    key={item.id}
                    variant="timeline"
                    delayMs={idx * 75}
                    className="py-4 first:pt-0 last:pb-0"
                  >
                    <ExperienceRow item={item} />
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Education & Certifications */}
          <Reveal
            variant="heading"
            delayMs={100}
            className="glass-surface rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                Education &amp; Certifications
              </h3>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {EDUCATION_CERTS.map((item, idx) => (
                <Reveal
                  key={item.id}
                  variant="timeline"
                  delayMs={idx * 75}
                  className="py-4 first:pt-0 last:pb-0"
                >
                  <ExperienceRow item={item} />
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
