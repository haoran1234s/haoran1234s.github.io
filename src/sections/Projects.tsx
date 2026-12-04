import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import { useApp } from '../context/app-context'
import type { Project } from '../data/content'
import { ArrowUpRight, Cube3D } from '../components/Icons'
import { ProjectCover } from '../components/ProjectCover'
import { ProjectModal, type FlipState } from '../components/ProjectModal'
import { SectionHeading } from '../components/SectionHeading'
import { useReveal } from '../hooks/useReveal'
import { cls } from '../lib/cls'
import { Flip, gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { pad } from '../lib/motion'
import { scrollToTarget } from '../lib/scroll'
import './Projects.css'

/** Keep in sync with the media query in Projects.css. */
const HORIZONTAL_QUERY = '(min-width: 900px) and (prefers-reduced-motion: no-preference)'
const STACKED_QUERY = '(max-width: 899px) and (prefers-reduced-motion: no-preference)'

interface OpenState {
  id: string
  flip: FlipState | null
}

export function Projects({ sectionIndex = '04' }: { sectionIndex?: string }) {
  const { content, lang, openModelViewer, selectScopePreset } = useApp()
  const { projects, ui } = content
  const categories = projects.categories
  const [activeCategory, setActiveCategory] = useState('all')
  const visibleItems = useMemo(
    () =>
      !categories || activeCategory === 'all'
        ? projects.items
        : projects.items.filter((item) => item.category === activeCategory),
    [categories, activeCategory, projects.items],
  )
  const visibleIndexById = useMemo(
    () => new Map(visibleItems.map((item, idx) => [item.id, idx])),
    [visibleItems],
  )
  const root = useRef<HTMLElement>(null)
  const pendingConsultRef = useRef<string | null>(null)
  const hasFilteredRef = useRef(false)
  const [opened, setOpened] = useState<OpenState | null>(null)
  useReveal(root)

  useEffect(() => {
    if (!hasFilteredRef.current) return
    const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => window.cancelAnimationFrame(raf)
  }, [activeCategory])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        HORIZONTAL_QUERY,
        () => {
          const el = root.current!
          const pin = el.querySelector<HTMLElement>('.projects__pin')!
          const track = el.querySelector<HTMLElement>('.projects__track')!
          const counter = el.querySelector<HTMLElement>('.projects__current')!
          const bar = el.querySelector<HTMLElement>('.projects__bar i')!
          const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth)

          if (distance() > 24) {
            const scroller = gsap.to(track, {
              x: () => -distance(),
              ease: 'none',
              scrollTrigger: {
                trigger: pin,
                start: 'top top',
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  bar.style.transform = `scaleX(${self.progress})`
                  counter.textContent = pad(
                    Math.min(visibleItems.length, Math.floor(self.progress * visibleItems.length) + 1),
                  )
                },
              },
            })

            gsap.utils
              .toArray<HTMLElement>('.project-card:not(.is-hidden) .project-card__parallax', el)
              .forEach((layer) => {
                gsap.fromTo(
                  layer,
                  { xPercent: -6 },
                  {
                    xPercent: 6,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: layer.closest('.project-card'),
                      containerAnimation: scroller,
                      start: 'left right',
                      end: 'right left',
                      scrub: true,
                    },
                  },
                )
              })
          } else {
            gsap.set(track, { x: 0 })
            bar.style.transform = 'scaleX(1)'
            counter.textContent = pad(visibleItems.length)
          }

          if (hasFilteredRef.current) {
            gsap.from('.project-card:not(.is-hidden)', {
              y: 28,
              autoAlpha: 0,
              duration: 0.75,
              ease: 'expo.out',
              stagger: 0.05,
            })
          } else {
            gsap.from('.project-card:not(.is-hidden)', {
              x: 160,
              autoAlpha: 0,
              rotate: 3,
              duration: 1.4,
              ease: 'expo.out',
              stagger: 0.08,
              scrollTrigger: { trigger: pin, start: 'top 75%', once: true },
            })
          }
        },
        root,
      )
      mm.add(
        STACKED_QUERY,
        () => {
          gsap.utils.toArray<HTMLElement>('.project-card:not(.is-hidden)', root.current).forEach((card) => {
            gsap.from(card, {
              y: 64,
              autoAlpha: 0,
              duration: 1.2,
              ease: 'expo.out',
              scrollTrigger: { trigger: card, start: 'top 90%', once: true },
            })
          })
        },
        root,
      )
    },
    { scope: root, dependencies: [activeCategory, visibleItems.length], revertOnUpdate: true },
  )

  const getCardMedia = useCallback(
    (id: string) => root.current?.querySelector<HTMLElement>(`.project-card [data-flip-id="cover-${id}"]`) ?? null,
    [],
  )

  const open = (project: Project, event: MouseEvent<HTMLButtonElement>) => {
    const media = event.currentTarget.querySelector<HTMLElement>('.project-card__media')
    setOpened({ id: project.id, flip: media ? Flip.getState(media, { props: 'borderRadius' }) : null })
  }

  const onSelectCategory = (categoryId: string) => {
    if (categoryId === activeCategory) return
    hasFilteredRef.current = true
    setActiveCategory(categoryId)
  }

  const onConsultFromModal = useCallback((presetScopeId?: string) => {
    pendingConsultRef.current = presetScopeId ?? 'ai-saas'
  }, [])

  const onClosed = useCallback(
    (id: string) => {
      setOpened(null)
      const pendingScope = pendingConsultRef.current
      if (pendingScope) {
        pendingConsultRef.current = null
        selectScopePreset(pendingScope)
        window.requestAnimationFrame(() => scrollToTarget('#estimator'))
        return
      }
      root.current?.querySelector<HTMLElement>(`[data-project="${id}"]`)?.focus({ preventScroll: true })
    },
    [selectScopePreset],
  )

  const openIndex = opened ? visibleItems.findIndex((item) => item.id === opened.id) : -1
  const openProject = openIndex >= 0 ? visibleItems[openIndex] : null
  const nextProject = openIndex >= 0 ? visibleItems[(openIndex + 1) % visibleItems.length] : null

  return (
    <section id="projects" className="projects" ref={root}>
      <div className="projects__pin">
        <div className="container projects__head">
          <div className="projects__head-main">
            <SectionHeading index={sectionIndex} label={projects.label} title={projects.title} intro={projects.intro} />
            {categories && categories.length > 0 && (
              <div className="projects__filters" role="tablist" aria-label={projects.label}>
                {categories.map((cat) => {
                  const count =
                    cat.id === 'all'
                      ? projects.items.length
                      : projects.items.filter((item) => item.category === cat.id).length
                  const active = cat.id === activeCategory
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={cls('projects__filter', active && 'is-active')}
                      onClick={() => onSelectCategory(cat.id)}
                    >
                      <span>{cat.label}</span>
                      <small>{pad(count)}</small>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
          <div className="projects__progress" aria-hidden="true">
            <span className="projects__count">
              <span className="projects__current">01</span> / {pad(visibleItems.length)}
            </span>
            <span className="projects__bar">
              <i />
            </span>
            <span className="projects__caption">{ui.projectsCounter}</span>
          </div>
        </div>

        <ul className="projects__track">
          {projects.items.map((project, index) => {
            const visibleIdx = visibleIndexById.get(project.id)
            const isVisible = visibleIdx !== undefined
            return (
              <li
                className={cls('project-card', !isVisible && 'is-hidden')}
                key={project.id}
                aria-hidden={!isVisible || undefined}
              >
                {project.modelUrl && (
                  <button
                    type="button"
                    className="project-card__3d-btn"
                    onClick={() => openModelViewer(project.id)}
                    aria-label={`${lang === 'zh' ? '3D 旋转查看' : '3D Orbit'}: ${project.title}`}
                    tabIndex={isVisible ? undefined : -1}
                  >
                    <Cube3D width={14} height={14} />
                    <span>{lang === 'zh' ? '3D 旋转查看' : '3D Orbit'}</span>
                  </button>
                )}
                <button
                  type="button"
                  className="project-card__open"
                  data-project={project.id}
                  data-cursor="view"
                  data-cursor-text={ui.view}
                  aria-haspopup="dialog"
                  aria-label={`${ui.viewProject}: ${project.title}`}
                  tabIndex={isVisible ? undefined : -1}
                  onClick={(event) => open(project, event)}
                >
                  <span className="project-card__media" data-flip-id={`cover-${project.id}`}>
                    <span className="project-card__parallax">
                      <ProjectCover project={project} />
                    </span>
                    {project.badge && <span className="project-card__tag">{project.badge}</span>}
                    <span className={`project-card__badge${project.modelUrl ? ' project-card__badge--left' : ''}`}>
                      {ui.view}
                      <ArrowUpRight width={14} height={14} />
                    </span>
                  </span>
                  <span className="project-card__info">
                    <span className="project-card__index">{pad((visibleIdx ?? index) + 1)}</span>
                    <span className="project-card__text">
                      <span className="project-card__title">{project.title}</span>
                      <span className="project-card__subtitle">{project.subtitle}</span>
                    </span>
                    <span className="project-card__year">{project.year}</span>
                  </span>
                </button>
              </li>
            )
          })}
          <li className="project-card project-card--more">
            <a
              className="project-more"
              href={projects.more.href}
              target={projects.more.href.startsWith('#') ? undefined : '_blank'}
              rel={projects.more.href.startsWith('#') ? undefined : 'noreferrer'}
              onClick={
                projects.more.href.startsWith('#')
                  ? (event) => {
                      event.preventDefault()
                      scrollToTarget(projects.more.href)
                    }
                  : undefined
              }
            >
              <span className="project-more__title">{projects.more.title}</span>
              <span className="project-more__text">{projects.more.text}</span>
              <span className="project-more__cta">
                {projects.more.cta}
                <span className="project-more__icon">
                  <ArrowUpRight width={22} height={22} />
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>

      {opened && openProject && nextProject && (
        <ProjectModal
          project={openProject}
          index={openIndex}
          total={visibleItems.length}
          nextTitle={nextProject.title}
          flipState={opened.flip}
          getCardMedia={getCardMedia}
          onNext={() => setOpened({ id: nextProject.id, flip: opened.flip })}
          onConsult={projects.consultCta ? onConsultFromModal : undefined}
          onClosed={onClosed}
        />
      )}
    </section>
  )
}
