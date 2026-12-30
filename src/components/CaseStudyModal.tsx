import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../types/content';
import { ProjectPlate } from './ProjectPlate';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onDiscuss: (subject: string) => void;
}

export function CaseStudyModal({ project, onClose, onDiscuss }: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay-in fixed inset-0 z-50 flex items-center justify-center bg-[#090909]/88 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel-in relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-gold/30 bg-[#141414] shadow-2xl">
        {/* Sticky modal header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-ink-primary/10 bg-[#141414]/95 px-5 py-4 backdrop-blur-sm sm:px-8">
          <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.2em]">
            <span className="text-gold">{project.code}</span>
            <span className="text-ink-muted">/</span>
            <span className="text-ink-secondary">{project.classification}</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-ink-primary/15 text-ink-primary transition-colors hover:border-gold hover:text-gold"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 10. Visual Mockup Plate */}
        <ProjectPlate
          variant={project.plateVariant}
          index={project.index}
          label={project.plateLabel}
          meta={project.plateMeta}
        />

        <div className="space-y-9 p-6 sm:p-10">
          {/* Header summary */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
              {project.clientOrSubject}
            </p>
            <h3
              id="case-study-title"
              className="mt-2.5 font-display text-[clamp(1.7rem,3vw,2.4rem)] font-normal leading-tight text-ink-primary"
            >
              {project.title}
            </h3>
            <p className="mt-2 text-[12px] tracking-[0.06em] text-ink-muted">{project.subtitle}</p>
            <div className="mt-5 border-l-2 border-gold/60 bg-[#090909] px-4 py-3 text-[12.5px] font-light leading-relaxed text-gold-light/90">
              {project.disclaimer}
            </div>
          </div>

          {/* 01. Project Overview & 02. Business Problem */}
          <div className="grid grid-cols-1 gap-7 border-t border-ink-primary/10 pt-8 md:grid-cols-2">
            <div>
              <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                01 · Project Overview
              </h4>
              <p className="mt-3 text-[14px] font-light leading-[1.78] text-ink-primary/85">
                {project.overview}
              </p>
            </div>
            <div>
              <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                02 · Business Problem
              </h4>
              <p className="mt-3 text-[14px] font-light leading-[1.78] text-ink-primary/85">
                {project.businessProblem}
              </p>
            </div>
          </div>

          {/* 03. Marketing Objectives & 04. Target Audience */}
          <div className="grid grid-cols-1 gap-7 border-t border-ink-primary/10 pt-8 md:grid-cols-2">
            <div>
              <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                03 · Marketing Objectives
              </h4>
              <ul className="mt-3.5 space-y-2.5">
                {project.objectives.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13.5px] font-light leading-relaxed text-ink-primary/85"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                04 · Target Audience
              </h4>
              <ul className="mt-3.5 space-y-2.5">
                {project.targetAudience.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13.5px] font-light leading-relaxed text-ink-primary/85"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 05. Research & Strategy */}
          <div className="border-t border-ink-primary/10 pt-8">
            <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              05 · Research & Strategy
            </h4>
            <ul className="mt-4 space-y-3">
              {project.researchAndStrategy.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[14px] font-light leading-[1.72] text-ink-primary/85"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold/75" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Deep-dive strategic cards */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {project.strategyDeepDive.map((block) => (
                <div
                  key={block.heading}
                  className="border border-ink-primary/10 bg-[#090909] p-5"
                >
                  <h5 className="font-display text-[17px] font-normal text-ink-primary">
                    {block.heading}
                  </h5>
                  <dl className="mt-4 space-y-3">
                    {block.items.map((pair) => (
                      <div key={pair.label}>
                        <dt className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-gold">
                          {pair.label}
                        </dt>
                        <dd className="mt-1 text-[13px] font-light leading-relaxed text-ink-secondary">
                          {pair.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            {/* Optional automation workflow flowchart */}
            {project.workflowSteps && project.workflowSteps.length > 0 && (
              <div className="mt-6 border border-ink-primary/10 bg-[#090909] p-5 sm:p-6">
                <h5 className="font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-gold">
                  Automation Flowchart Sequence (Blueprint)
                </h5>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {project.workflowSteps.map((step, idx) => (
                    <div
                      key={step}
                      className="flex flex-col justify-between border border-gold/25 bg-[#141414] p-3.5 text-[12.5px] font-light text-ink-primary/90"
                    >
                      <span>{step}</span>
                      {idx < project.workflowSteps!.length - 1 && (
                        <ArrowDown className="mt-2 h-3 w-3 text-gold/60 sm:hidden" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Optional structured budget / calendar / roadmap table */}
            {project.structuredTable && (
              <div className="mt-6 overflow-hidden border border-ink-primary/10 bg-[#090909]">
                <div className="border-b border-ink-primary/10 px-5 py-4">
                  <h5 className="font-display text-[17px] font-normal text-ink-primary">
                    {project.structuredTable.heading}
                  </h5>
                  <p className="mt-1 text-[11.5px] font-light text-ink-muted">
                    {project.structuredTable.caption}
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-ink-primary/10 bg-[#111111] text-[10px] font-medium uppercase tracking-[0.18em] text-gold">
                        {project.structuredTable.headers.map((header) => (
                          <th key={header} className="whitespace-nowrap px-5 py-3">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {project.structuredTable.rows.map((row, rowIdx) => (
                        <tr
                          key={rowIdx}
                          className="border-b border-ink-primary/[0.06] last:border-b-0"
                        >
                          {row.map((cell, cellIdx) => (
                            <td
                              key={cellIdx}
                              className={`px-5 py-3 font-light ${
                                cellIdx === 0 ? 'font-normal text-ink-primary' : 'text-ink-secondary'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* 06. Tools Used & 07. Execution Process */}
          <div className="grid grid-cols-1 gap-7 border-t border-ink-primary/10 pt-8 md:grid-cols-2">
            <div>
              <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                06 · Tools Used
              </h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-ink-primary/15 bg-[#090909] px-3 py-1.5 text-[11.5px] text-ink-primary/85"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                07 · Execution Process
              </h4>
              <ol className="mt-4 space-y-2.5">
                {project.executionProcess.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="mt-0.5 font-display text-sm italic text-gold">
                      0{idx + 1}
                    </span>
                    <span className="text-[13.5px] font-light leading-relaxed text-ink-primary/85">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* 08. Expected Outcomes (Projections) & 09. Key Learning */}
          <div className="grid grid-cols-1 gap-7 border-t border-ink-primary/10 pt-8 md:grid-cols-2">
            <div className="border border-ink-primary/10 bg-[#090909] p-5">
              <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                08 · Expected Outcomes (Projections)
              </h4>
              <ul className="mt-3.5 space-y-2.5">
                {project.expectedOutcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] font-light leading-relaxed text-ink-secondary"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-ink-primary/10 bg-[#090909] p-5">
              <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                09 · Key Learning
              </h4>
              <ul className="mt-3.5 space-y-2.5">
                {project.keyLearning.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] font-light leading-relaxed text-ink-secondary"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 border-t border-ink-primary/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" onClick={onClose} className="btn-luxury-ghost">
              Close Documentation
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onDiscuss(project.title);
              }}
              className="btn-luxury-primary"
            >
              <span>Discuss a Similar Strategy</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
