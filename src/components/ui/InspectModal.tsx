import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Check,
  Code2,
  Coffee,
  Copy,
  ExternalLink,
  FileDown,
  FolderGit2,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, type RoomId } from '../../data/portfolioData';

interface InspectModalProps {
  activeRoom: RoomId | null;
  onClose: () => void;
}

const MODAL_META: Record<RoomId, { title: string; subtitle: string; accent: string }> = {
  intro: {
    title: 'Coffee & Intro',
    subtitle: 'About Abhishek',
    accent: 'bg-amber-400',
  },
  projects: {
    title: 'Command Center',
    subtitle: 'Featured Engineering Projects',
    accent: 'bg-indigo-400',
  },
  skills: {
    title: 'The Tech Lab',
    subtitle: 'Languages, Frameworks & Infrastructure',
    accent: 'bg-emerald-400',
  },
  experiments: {
    title: 'Side Quests Nook',
    subtitle: 'Open Source & Weekend Experiments',
    accent: 'bg-violet-400',
  },
  experience: {
    title: 'The Timeline Room',
    subtitle: 'Work Experience & Education',
    accent: 'bg-teal-400',
  },
  contact: {
    title: 'Comms Booth',
    subtitle: 'Get in Touch',
    accent: 'bg-orange-400',
  },
  corkboard: {
    title: 'Studio Notice Board',
    subtitle: 'Availability & Quick Highlights',
    accent: 'bg-amber-300',
  },
};

export const InspectModal: React.FC<InspectModalProps> = ({ activeRoom, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!activeRoom) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeRoom, onClose]);

  if (!activeRoom) return null;

  const meta = MODAL_META[activeRoom];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.owner.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={meta.title}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border-4 border-stone-900 bg-[#fbf7f0] shadow-[8px_8px_0_#1c1917]"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b-4 border-stone-900 bg-white px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className={`h-4 w-4 rounded-sm border-2 border-stone-900 ${meta.accent}`} />
            <div>
              <h2 className="font-pixel text-sm sm:text-base font-bold text-stone-900">
                {meta.title}
              </h2>
              <p className="text-xs text-stone-600">{meta.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-stone-900 bg-stone-100 text-stone-900 transition hover:bg-rose-200 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-5 space-y-5">
          {activeRoom === 'intro' && (
            <>
              <div className="flex items-start gap-3 rounded-xl border-2 border-stone-900 bg-amber-50 p-4">
                <Coffee className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    {PORTFOLIO_DATA.about.headline}
                  </h3>
                  <div className="mt-2 space-y-2 text-sm leading-relaxed text-stone-700">
                    {PORTFOLIO_DATA.about.bio.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PORTFOLIO_DATA.about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border-2 border-stone-900 bg-white p-3 shadow-[3px_3px_0_#1c1917]"
                  >
                    <p className="font-pixel text-[10px] uppercase text-stone-500">{fact.label}</p>
                    <p className="mt-1 text-sm font-semibold text-stone-900">{fact.value}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeRoom === 'projects' && (
            <div className="space-y-4">
              {PORTFOLIO_DATA.projects.map((project) => (
                <article
                  key={project.id}
                  className="rounded-xl border-2 border-stone-900 bg-white p-4 shadow-[4px_4px_0_#1c1917]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <FolderGit2 className="h-4 w-4 text-indigo-600" />
                        <h3 className="font-display text-lg font-bold text-stone-900">
                          {project.title}
                        </h3>
                        <span className="rounded-full border border-stone-900 bg-amber-200 px-2 py-0.5 font-pixel text-[9px] font-bold text-stone-900">
                          {project.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-stone-600">
                        {project.tagline}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border-2 border-stone-900 bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-900 hover:bg-stone-200"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border-2 border-stone-900 bg-amber-300 px-2.5 py-1 text-xs font-semibold text-stone-900 hover:bg-amber-400"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-stone-700">
                    {project.description}
                  </p>

                  <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-stone-700">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-stone-900/30 bg-stone-100 px-2 py-0.5 font-mono-code text-[11px] text-stone-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeRoom === 'skills' && (
            <div className="space-y-4">
              {PORTFOLIO_DATA.skills.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border-2 border-stone-900 bg-white p-4 shadow-[4px_4px_0_#1c1917]"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-emerald-600" />
                    <h3 className="font-pixel text-xs font-bold uppercase text-stone-900">
                      {group.category}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-lg border border-stone-300 bg-stone-50 p-2.5"
                      >
                        <p className="text-sm font-bold text-stone-900">{item.name}</p>
                        <p className="mt-0.5 text-xs text-stone-600">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeRoom === 'experiments' && (
            <div className="space-y-3">
              {PORTFOLIO_DATA.experiments.map((exp) => (
                <div
                  key={exp.title}
                  className="rounded-xl border-2 border-stone-900 bg-white p-4 shadow-[4px_4px_0_#1c1917]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-violet-600" />
                      <h3 className="font-display text-base font-bold text-stone-900">
                        {exp.title}
                      </h3>
                    </div>
                    <span className="rounded border border-stone-900 bg-violet-100 px-2 py-0.5 font-pixel text-[9px] font-bold text-stone-900">
                      {exp.kind}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-stone-700">{exp.description}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-stone-100 px-2 py-0.5 font-mono-code text-[11px] text-stone-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
                      >
                        View Repo <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeRoom === 'experience' && (
            <div className="space-y-4">
              <h3 className="font-pixel text-[10px] uppercase tracking-wide text-stone-600">
                Work Experience
              </h3>
              {PORTFOLIO_DATA.experience.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="rounded-xl border-2 border-stone-900 bg-white p-4 shadow-[4px_4px_0_#1c1917]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-emerald-700" />
                      <div>
                        <h3 className="font-display text-base font-bold text-stone-900">
                          {exp.role}
                        </h3>
                        <p className="text-xs font-semibold text-emerald-800">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                    </div>
                    <span className="rounded border border-stone-900 bg-emerald-100 px-2 py-0.5 font-pixel text-[10px] font-bold text-stone-900">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm text-stone-700">{exp.summary}</p>
                  <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs text-stone-700">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}

              <h3 className="pt-2 font-pixel text-[10px] uppercase tracking-wide text-stone-600">
                Education
              </h3>
              {PORTFOLIO_DATA.education.map((education) => (
                <div
                  key={`${education.title}-${education.subtitle}`}
                  className="rounded-xl border-2 border-stone-900 bg-white p-4 shadow-[4px_4px_0_#1c1917]"
                >
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-sky-700" />
                    <div>
                      <h3 className="font-display text-base font-bold text-stone-900">
                        {education.title}
                      </h3>
                      <p className="text-xs font-semibold text-sky-800">{education.subtitle}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeRoom === 'contact' && (
            <div className="space-y-4">
              <div className="rounded-xl border-2 border-stone-900 bg-orange-50 p-4">
                <p className="text-sm leading-relaxed text-stone-800">
                  {PORTFOLIO_DATA.owner.availability}. Whether you have a role, a product idea, or
                  just want to talk shop about distributed systems and UI craft, my inbox is open.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-stone-900 bg-white p-4 shadow-[4px_4px_0_#1c1917]">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-orange-600" />
                  <div>
                    <p className="font-pixel text-[10px] uppercase text-stone-500">Email</p>
                    <p className="font-mono-code text-sm font-semibold text-stone-900">
                      {PORTFOLIO_DATA.owner.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border-2 border-stone-900 bg-amber-300 px-3 py-1.5 font-pixel text-xs font-bold text-stone-900 shadow-[2px_2px_0_#1c1917] hover:bg-amber-400 cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={PORTFOLIO_DATA.owner.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border-2 border-stone-900 bg-white p-3.5 shadow-[3px_3px_0_#1c1917] hover:bg-stone-50"
                >
                  <span className="flex items-center gap-2 font-semibold text-sm text-stone-900">
                    <Github className="h-4 w-4" /> GitHub
                  </span>
                  <ExternalLink className="h-4 w-4 text-stone-500" />
                </a>
                <a
                  href={PORTFOLIO_DATA.owner.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border-2 border-stone-900 bg-white p-3.5 shadow-[3px_3px_0_#1c1917] hover:bg-stone-50"
                >
                  <span className="flex items-center gap-2 font-semibold text-sm text-stone-900">
                    <Linkedin className="h-4 w-4 text-sky-700" /> LinkedIn
                  </span>
                  <ExternalLink className="h-4 w-4 text-stone-500" />
                </a>
              </div>

              <a
                href={PORTFOLIO_DATA.owner.socials.resume}
                download={PORTFOLIO_DATA.owner.resumeFileName}
                className="flex items-center justify-between rounded-xl border-2 border-stone-900 bg-emerald-100 p-4 shadow-[4px_4px_0_#1c1917] transition hover:bg-emerald-200"
              >
                <span className="flex items-center gap-3">
                  <FileDown className="h-5 w-5 text-emerald-800" />
                  <span>
                    <span className="block font-pixel text-xs font-bold text-stone-900">
                      Download Resume (PDF)
                    </span>
                    <span className="block text-xs text-stone-700">
                      {PORTFOLIO_DATA.owner.resumeFileName}
                    </span>
                  </span>
                </span>
                <span className="rounded-lg border-2 border-stone-900 bg-white px-3 py-1 font-pixel text-[11px] font-bold text-stone-900 shadow-[2px_2px_0_#1c1917]">
                  PDF ↓
                </span>
              </a>
            </div>
          )}

          {activeRoom === 'corkboard' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PORTFOLIO_DATA.corkboardNotes.map((note) => (
                  <div
                    key={note.title}
                    className={`${note.color} rounded-xl border-2 border-stone-900 p-4 shadow-[4px_4px_0_#1c1917]`}
                  >
                    <div className="flex items-center gap-2">
                      <Terminal className="h-4 w-4 text-stone-800" />
                      <h3 className="font-pixel text-xs font-bold text-stone-900">{note.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-stone-800">{note.body}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-end">
                <a
                  href={PORTFOLIO_DATA.owner.socials.resume}
                  download={PORTFOLIO_DATA.owner.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-stone-900 bg-emerald-200 px-4 py-2 font-pixel text-xs font-bold text-stone-900 shadow-[3px_3px_0_#1c1917] transition hover:bg-emerald-300"
                >
                  <FileDown className="h-4 w-4 text-emerald-800" />
                  Download Resume (PDF)
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
