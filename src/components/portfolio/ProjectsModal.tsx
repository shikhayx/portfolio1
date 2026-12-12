'use client';

import { useEffect } from 'react';
import { PORTFOLIO_CONFIG } from '@/config/portfolio';

interface ProjectsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ProjectsModal({ open, onClose }: ProjectsModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="projects-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="projects-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="projects-modal">
        <div className="projects-modal__header">
          <div>
            <span className="projects-modal__eyebrow">PORTFOLIO SHOWCASE</span>
            <h2 id="projects-modal-title">Projects</h2>
          </div>
          <button
            type="button"
            className="projects-modal__close"
            onClick={onClose}
            aria-label="Close projects showcase"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 96 960 960"
              width="24"
              height="24"
              aria-hidden="true"
            >
              <path d="m256 856-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" />
            </svg>
          </button>
        </div>

        <div className="projects-modal__body">
          {PORTFOLIO_CONFIG.projectCategories.map((group) => (
            <section key={group.title} className="projects-category">
              <div className="projects-category__head">
                <h3>{group.title}</h3>
                <span className="projects-category__count">
                  {group.projects.length} Websites
                </span>
              </div>

              <div className="projects-grid">
                {group.projects.map((project) => (
                  <article key={project.url} className="project-card">
                    {/* Browser-chrome website preview matching 3D wall posters */}
                    <div
                      className="project-preview"
                      style={{ ['--card-accent' as string]: project.accent }}
                    >
                      <div className="project-preview__chrome">
                        <span className="dot dot--red" />
                        <span className="dot dot--yellow" />
                        <span className="dot dot--green" />
                        <span className="project-preview__domain">
                          {project.domain}
                        </span>
                      </div>
                      <div className="project-preview__screen">
                        <div className="project-preview__title">
                          {project.name}
                        </div>
                        <div className="project-preview__rule" />
                        <div className="project-preview__wireframe">
                          <span className="wf-bar wf-bar--lg" />
                          <span className="wf-bar wf-bar--md" />
                        </div>
                      </div>
                    </div>

                    <div className="project-card__content">
                      <span className="project-card__category">
                        {project.category}
                      </span>
                      <h4 className="project-card__name">{project.name}</h4>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-live-btn"
                      >
                        <span>Live Website</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          aria-hidden="true"
                        >
                          <path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7zm-2 16H5V7h7V5H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-7h-2v7h-5z" />
                        </svg>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
