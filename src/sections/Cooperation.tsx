import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, Copy } from '../components/Icons'
import { SectionHeading } from '../components/SectionHeading'
import { useApp } from '../context/app-context'
import { useReveal } from '../hooks/useReveal'
import { cls } from '../lib/cls'
import { gsap, useGSAP } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/motion'
import './Cooperation.css'

async function copyClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.append(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

/** 接单轨道：透明 4 步交付流程 + 互动需求工期评估与咨询单生成器 + 4 项合作保障 */
export function Cooperation({ sectionIndex = '04' }: { sectionIndex?: string }) {
  const { content, lang, selectedScopeId, selectScopePreset } = useApp()
  const coop = content.cooperation
  const phone = content.profile.phone ?? ''
  const root = useRef<HTMLElement>(null)
  const minEl = useRef<HTMLSpanElement>(null)
  const maxEl = useRef<HTMLSpanElement>(null)
  const rangeAnim = useRef({ min: 10, max: 18 })

  const defaultTypeId = coop?.estimator.types[0]?.id ?? 'ai-saas'
  const defaultPaceId = coop?.estimator.paces[0]?.id ?? 'standard'

  const typeId =
    selectedScopeId && coop?.estimator.types.some((item) => item.id === selectedScopeId)
      ? selectedScopeId
      : defaultTypeId
  const [addonIds, setAddonIds] = useState<string[]>(['auth', 'deploy'])
  const [paceId, setPaceId] = useState<string>(defaultPaceId)
  const [copiedTarget, setCopiedTarget] = useState<'brief' | 'wechat' | null>(null)

  useReveal(root)

  useEffect(() => {
    if (!copiedTarget) return
    const timer = window.setTimeout(() => setCopiedTarget(null), 2200)
    return () => window.clearTimeout(timer)
  }, [copiedTarget])

  const estimate = useMemo(() => {
    if (!coop) return null
    const { types, addons, paces } = coop.estimator
    const activeType = types.find((item) => item.id === typeId) ?? types[0]
    const activePace = paces.find((item) => item.id === paceId) ?? paces[0]
    const activeAddons = addons.filter((item) => addonIds.includes(item.id))

    const rawMin = activeType.baseDays[0] + activeAddons.reduce((sum, item) => sum + item.extraDays[0], 0)
    const rawMax = activeType.baseDays[1] + activeAddons.reduce((sum, item) => sum + item.extraDays[1], 0)
    const minDays = Math.max(4, Math.round(rawMin * activePace.multiplier))
    const maxDays = Math.max(minDays + 3, Math.round(rawMax * activePace.multiplier))

    const stack: string[] = [...activeType.stack]
    const seenTokens = new Set(
      stack.flatMap((entry) =>
        entry
          .toLowerCase()
          .split(/[/,+]/)
          .map((token) => token.trim())
          .filter(Boolean),
      ),
    )
    for (const addon of activeAddons) {
      for (const tech of addon.stack ?? []) {
        const key = tech.trim().toLowerCase()
        if (!key || seenTokens.has(key)) continue
        seenTokens.add(key)
        stack.push(tech)
      }
    }

    const addonsText = activeAddons.length
      ? activeAddons.map((item) => item.label).join(lang === 'zh' ? '、' : ', ')
      : lang === 'zh'
        ? '仅核心基础功能'
        : 'Core scope only'

    const brief =
      lang === 'zh'
        ? [
            '【项目需求咨询 · Harlan Studio】',
            `- 项目方向：${activeType.label}`,
            `- 叠加模块：${addonsText}`,
            `- 期望节奏：${activePace.label}`,
            `- 参考工期：约 ${minDays}–${maxDays} 个工作日`,
            `- 意向架构：${stack.join(' / ')}`,
            '- 补充想法：（可粘贴参考站点或简述核心业务流程）',
          ].join('\n')
        : [
            '[Project Inquiry · Harlan Studio]',
            `- Track: ${activeType.label}`,
            `- Capabilities: ${addonsText}`,
            `- Rhythm: ${activePace.label}`,
            `- Estimated window: ~${minDays}-${maxDays} business days`,
            `- Suggested stack: ${stack.join(' / ')}`,
            '- Notes: (Share reference links or core product goals)',
          ].join('\n')

    return { activeType, activePace, activeAddons, minDays, maxDays, stack, brief }
  }, [coop, typeId, addonIds, paceId, lang])

  // 工期数字变化时的弹性滚动过渡
  useEffect(() => {
    if (!estimate) return
    const { minDays, maxDays } = estimate
    if (prefersReducedMotion()) {
      rangeAnim.current = { min: minDays, max: maxDays }
      if (minEl.current) minEl.current.textContent = String(minDays)
      if (maxEl.current) maxEl.current.textContent = String(maxDays)
      return
    }
    const tween = gsap.to(rangeAnim.current, {
      min: minDays,
      max: maxDays,
      duration: 0.6,
      ease: 'expo.out',
      onUpdate: () => {
        if (minEl.current) minEl.current.textContent = String(Math.round(rangeAnim.current.min))
        if (maxEl.current) maxEl.current.textContent = String(Math.round(rangeAnim.current.max))
      },
    })
    return () => {
      tween.kill()
    }
  }, [estimate])

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.coop-step', {
        y: 40,
        autoAlpha: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.coop__steps', start: 'top 84%', once: true },
      })
      gsap.fromTo(
        '.coop__rail i',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.coop__steps', start: 'top 82%', end: 'bottom 58%', scrub: 0.5 },
        },
      )
      gsap.from('.estimator__col', {
        y: 36,
        autoAlpha: 0,
        duration: 1.05,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.estimator', start: 'top 84%', once: true },
      })
      gsap.from('.guarantee-card', {
        y: 30,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.07,
        scrollTrigger: { trigger: '.coop__guarantees', start: 'top 86%', once: true },
      })
    },
    { scope: root },
  )

  if (!coop || !estimate) return null

  const toggleAddon = (id: string) => {
    setAddonIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const onCopyBrief = async () => {
    if (await copyClipboard(estimate.brief)) setCopiedTarget('brief')
  }

  const onCopyWechat = async () => {
    if (phone && (await copyClipboard(phone))) setCopiedTarget('wechat')
  }

  return (
    <section id="cooperation" className="section coop" ref={root}>
      <div className="container">
        <SectionHeading index={sectionIndex} label={coop.label} title={coop.title} intro={coop.intro} />

        <div className="coop__steps-wrap">
          <div className="coop__rail" aria-hidden="true">
            <i />
          </div>
          <ol className="coop__steps">
            {coop.steps.map((step) => (
              <li className="coop-step" key={step.step}>
                <div className="coop-step__head">
                  <span className="coop-step__num">{step.step}</span>
                  <span className="coop-step__duration">{step.duration}</span>
                </div>
                <h3 className="coop-step__title">{step.title}</h3>
                <p className="coop-step__summary">{step.summary}</p>
                <p className="coop-step__output">{step.output}</p>
              </li>
            ))}
          </ol>
        </div>

        <div id="estimator" className="estimator">
          <div className="estimator__col estimator__controls">
            <div className="estimator__head">
              <span className="estimator__eyebrow">{coop.estimator.eyebrow}</span>
              <h3 className="estimator__title">{coop.estimator.title}</h3>
              <p className="estimator__subtitle">{coop.estimator.subtitle}</p>
            </div>

            <div className="estimator__group">
              <span className="estimator__label">{coop.estimator.typeLabel}</span>
              <div className="estimator__pills" role="radiogroup" aria-label={coop.estimator.typeLabel}>
                {coop.estimator.types.map((item) => {
                  const active = item.id === estimate.activeType.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={cls('estimator__pill', active && 'is-active')}
                      onClick={() => selectScopePreset(item.id)}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
              <p className="estimator__note">{estimate.activeType.summary}</p>
            </div>

            <div className="estimator__group">
              <span className="estimator__label">{coop.estimator.addonsLabel}</span>
              <div className="estimator__pills">
                {coop.estimator.addons.map((addon) => {
                  const active = addonIds.includes(addon.id)
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={active}
                      className={cls('estimator__pill estimator__pill--addon', active && 'is-active')}
                      onClick={() => toggleAddon(addon.id)}
                    >
                      <span className="estimator__check" aria-hidden="true">
                        {active && <Check width={12} height={12} />}
                      </span>
                      <span>{addon.label}</span>
                      <small>+{addon.extraDays[0]}–{addon.extraDays[1]}d</small>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="estimator__group">
              <span className="estimator__label">{coop.estimator.paceLabel}</span>
              <div className="estimator__paces" role="radiogroup" aria-label={coop.estimator.paceLabel}>
                {coop.estimator.paces.map((pace) => {
                  const active = pace.id === estimate.activePace.id
                  return (
                    <button
                      key={pace.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={cls('estimator__pace', active && 'is-active')}
                      onClick={() => setPaceId(pace.id)}
                    >
                      <strong>{pace.label}</strong>
                      <span>{pace.note}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="estimator__col estimator__result">
            <div className="estimator__metric">
              <span className="estimator__label">{coop.estimator.resultCycleLabel}</span>
              <p className="estimator__days">
                <span ref={minEl}>{estimate.minDays}</span>
                <span className="estimator__dash">–</span>
                <span ref={maxEl}>{estimate.maxDays}</span>
                <small>{coop.estimator.daysUnit}</small>
              </p>
              <p className="estimator__hint">{coop.estimator.briefHint}</p>
            </div>

            <div className="estimator__stack">
              <span className="estimator__label">{coop.estimator.resultStackLabel}</span>
              <ul className="chips">
                {estimate.stack.map((tech) => (
                  <li className="chip" key={tech}>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="estimator__brief-box">
              <span className="estimator__label">{coop.estimator.briefTitle}</span>
              <pre className="estimator__brief" tabIndex={0}>
                <code>{estimate.brief}</code>
              </pre>
            </div>

            <div className="estimator__actions">
              <button type="button" className="estimator__btn estimator__btn--primary" onClick={onCopyBrief}>
                {copiedTarget === 'brief' ? <Check width={16} height={16} /> : <Copy width={16} height={16} />}
                <span>{copiedTarget === 'brief' ? coop.estimator.copiedBrief : coop.estimator.copyBrief}</span>
              </button>
              {phone && (
                <button type="button" className="estimator__btn estimator__btn--ghost" onClick={onCopyWechat}>
                  {copiedTarget === 'wechat' ? <Check width={16} height={16} /> : <Copy width={16} height={16} />}
                  <span>{copiedTarget === 'wechat' ? coop.estimator.copiedWechat : coop.estimator.copyWechat}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="coop__guarantees-block">
          <h3 className="coop__subhead" data-reveal>
            {coop.guaranteesTitle}
          </h3>
          <ul className="coop__guarantees">
            {coop.guarantees.map((item) => (
              <li className="guarantee-card" key={item.index}>
                <span className="guarantee-card__index">{item.index}</span>
                <h4 className="guarantee-card__title">{item.title}</h4>
                <p className="guarantee-card__detail">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
