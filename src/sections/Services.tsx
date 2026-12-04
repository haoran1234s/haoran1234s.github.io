import { useRef, type PointerEvent } from 'react'
import { ArrowRight, Check } from '../components/Icons'
import { SectionHeading } from '../components/SectionHeading'
import { useApp } from '../context/app-context'
import { useReveal } from '../hooks/useReveal'
import { gsap, useGSAP } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/motion'
import { scrollToTarget } from '../lib/scroll'
import './Services.css'

/** 接单轨道：全栈服务能力矩阵，支持指针聚光灯微动效并一键带入下方需求评估器 */
export function Services({ sectionIndex = '01' }: { sectionIndex?: string }) {
  const { content, selectScopePreset } = useApp()
  const services = content.services
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.service-card', {
        y: 48,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: '.services__grid', start: 'top 84%', once: true },
      })
    },
    { scope: root },
  )

  if (!services) return null

  const onCardPointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    card.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  const onSelectService = (presetScopeId: string) => {
    selectScopePreset(presetScopeId)
    scrollToTarget('#estimator')
  }

  return (
    <section id="services" className="section services" ref={root}>
      <div className="container">
        <SectionHeading index={sectionIndex} label={services.label} title={services.title} intro={services.intro} />

        <div className="services__grid">
          {services.items.map((item) => (
            <article className="service-card" key={item.id} onPointerMove={onCardPointerMove}>
              <div className="service-card__top">
                <span className="service-card__index">{item.index}</span>
                <span className="service-card__cycle">{item.cycle}</span>
              </div>

              <div className="service-card__head">
                <h3 className="service-card__title">{item.title}</h3>
                <p className="service-card__tagline">{item.tagline}</p>
              </div>

              <p className="service-card__desc">{item.description}</p>

              <ul className="service-card__deliverables">
                {item.deliverables.map((point) => (
                  <li key={point}>
                    <Check width={14} height={14} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="service-card__foot">
                <ul className="chips">
                  {item.stack.map((tech) => (
                    <li className="chip" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="service-card__cta"
                  onClick={() => onSelectService(item.presetScopeId)}
                >
                  <span>{services.ctaLabel}</span>
                  <ArrowRight width={16} height={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
