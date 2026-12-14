'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SponsorLogo } from '@/components/SponsorLogo'
import { getModuleTypeLabel, type SponsorConfig, type SponsorZone } from '@/lib/sponsors'

interface AdBannerProps {
  sponsor: SponsorConfig
  variant: SponsorZone
  dismissible?: boolean
}

function hexToRgba(hex: string, alpha: number): string {
  const normalized = hex.replace('#', '')
  const value = normalized.length === 3
    ? normalized.split('').map((char) => char + char).join('')
    : normalized

  const int = Number.parseInt(value, 16)
  const red = (int >> 16) & 255
  const green = (int >> 8) & 255
  const blue = int & 255

  return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}

function getModuleBackground(sponsor: SponsorConfig): string {
  return `radial-gradient(circle at top left, ${hexToRgba(sponsor.backgroundColor, 0.34)}, transparent 30%), linear-gradient(135deg, rgba(2,6,23,0.98), ${hexToRgba(sponsor.backgroundColor, 0.88)} 56%, rgba(15,23,42,0.98))`
}

function getLogoFrameClasses(_sponsor: SponsorConfig, variant: SponsorZone): string {
  if (variant === 'top-banner') {
    return 'h-11 w-11 rounded-xl border-white/15 bg-white shadow-sm'
  }

  if (variant === 'inline') {
    return 'h-10 w-10 border-white/15 bg-white'
  }

  return 'h-10 w-10 border-white/15 bg-white'
}

function getLogoImageClasses(_sponsor: SponsorConfig): string {
  return 'p-2'
}

function SponsorImage({
  sponsor,
  variant,
  className,
  imageClassName,
  scrimClassName,
}: {
  sponsor: SponsorConfig
  variant: SponsorZone
  className?: string
  imageClassName?: string
  scrimClassName?: string
}) {
  if (!sponsor.bannerImageUrl) return null

  return (
    <div className={`relative overflow-hidden ${className || ''}`}>
      <Image
        src={sponsor.bannerImageUrl}
        alt={sponsor.bannerImageAlt || `${sponsor.name} creative`}
        fill
        sizes={
          variant === 'sidebar'
            ? '320px'
            : variant === 'footer'
              ? '(min-width: 1024px) 420px, 100vw'
              : '(min-width: 1024px) 560px, 100vw'
        }
        className={imageClassName || 'object-cover'}
        style={{ objectPosition: sponsor.imageFocus?.[variant] || 'center center' }}
        priority={variant === 'top-banner'}
      />
      <div className={scrimClassName || 'absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/35'} />
    </div>
  )
}

function SponsorHeader({ sponsor }: { sponsor: SponsorConfig }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="secondary" className="rounded-full border border-white/12 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
        Sponsored
      </Badge>
      <Badge variant="outline" className="rounded-full border-white/16 bg-white/6 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
        {getModuleTypeLabel(sponsor.moduleType)}
      </Badge>
      <span className="text-xs font-medium text-white/68">{sponsor.partnerType}</span>
    </div>
  )
}

function SponsorHighlights({ sponsor }: { sponsor: SponsorConfig }) {
  return (
    <div className="flex flex-wrap gap-2">
      {sponsor.highlights.slice(0, 2).map((highlight) => (
        <div
          key={highlight}
          className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-white/82 backdrop-blur"
        >
          {highlight}
        </div>
      ))}
    </div>
  )
}

function SponsorActions({ sponsor, compact = false }: { sponsor: SponsorConfig; compact?: boolean }) {
  return (
    <div className={`flex ${compact ? 'flex-col' : 'flex-col sm:flex-row'} gap-2`}>
      <Button asChild size={compact ? 'sm' : 'default'} className="border border-white/10 bg-white text-slate-950 shadow-sm hover:bg-white/90">
        <a href={sponsor.ctaUrl} target="_blank" rel="noopener noreferrer sponsored">
          {sponsor.ctaText}
          <ArrowRight className="ml-2 h-4 w-4" />
        </a>
      </Button>
      {sponsor.secondaryCtaText && sponsor.secondaryCtaUrl && (
        <Button asChild variant="outline" size={compact ? 'sm' : 'default'} className="border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white">
          {sponsor.secondaryCtaUrl.startsWith('/') ? (
            <Link href={sponsor.secondaryCtaUrl}>{sponsor.secondaryCtaText}</Link>
          ) : (
            <a href={sponsor.secondaryCtaUrl} target="_blank" rel="noopener noreferrer">
              {sponsor.secondaryCtaText}
            </a>
          )}
        </Button>
      )}
    </div>
  )
}

function SponsorVisualScene({
  sponsor,
  variant,
}: {
  sponsor: SponsorConfig
  variant: SponsorZone
}) {
  const supportingHighlight = sponsor.highlights[1] || sponsor.highlights[0]

  return (
    <div className="absolute inset-0 z-[1] overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.1),rgba(2,6,23,0.18)_38%,rgba(2,6,23,0.72)_100%)]" />
      <div className="absolute -right-10 top-8 h-36 w-36 rounded-full bg-cyan-400/12 blur-3xl" />
      <div className="absolute -left-6 bottom-10 h-28 w-28 rounded-full bg-violet-400/10 blur-3xl" />

      {sponsor.bannerImageUrl && (
        <div className="absolute inset-x-4 top-4 bottom-4">
          <div className="absolute inset-0 rounded-[28px] border border-white/8 bg-white/[0.03]" />
          <SponsorImage
            sponsor={sponsor}
            variant={variant}
            className="absolute inset-0 rounded-[28px]"
            imageClassName="object-cover scale-[1.1] drop-shadow-[0_22px_48px_rgba(2,6,23,0.6)]"
            scrimClassName="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_32%),linear-gradient(180deg,rgba(2,6,23,0.05),rgba(2,6,23,0.14)_48%,rgba(2,6,23,0.38))]"
          />
        </div>
      )}

      <div className="absolute right-5 top-5 max-w-[220px] rounded-full border border-white/12 bg-slate-950/55 px-4 py-2 text-xs font-medium text-white/88 shadow-[0_18px_40px_-32px_rgba(0,0,0,0.95)] backdrop-blur-md">
        {supportingHighlight}
      </div>

      <div className="absolute bottom-5 left-5 right-5 max-w-[340px] rounded-3xl border border-white/10 bg-slate-950/68 p-4 text-white shadow-[0_18px_40px_-28px_rgba(0,0,0,0.95)] backdrop-blur-md">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">Operator Use Case</p>
        <p className="text-sm leading-6 text-white/90">{sponsor.useCase}</p>
      </div>
    </div>
  )
}

function DismissButton({
  dismissible,
  sponsor,
  onDismiss,
}: {
  dismissible: boolean
  sponsor: SponsorConfig
  onDismiss: () => void
}) {
  if (!dismissible) return null

  return (
    <button
      onClick={onDismiss}
      className="absolute right-3 top-3 z-10 rounded-full border border-white/30 bg-slate-950/45 p-1.5 text-white/75 backdrop-blur transition-colors hover:text-white"
      aria-label={`Dismiss ${sponsor.name} sponsor module`}
    >
      <X className="h-4 w-4" />
    </button>
  )
}

export function AdBanner({ sponsor, variant, dismissible = false }: AdBannerProps) {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  if (variant === 'top-banner') {
    return (
      <Card
        className="relative mb-8 overflow-hidden border border-white/10 text-white shadow-[0_26px_90px_-38px_rgba(2,6,23,0.88)]"
        style={{ background: getModuleBackground(sponsor) }}
      >
        <DismissButton dismissible={dismissible} sponsor={sponsor} onDismiss={() => setDismissed(true)} />
        <CardContent className="p-0">
          <div className="grid gap-0 lg:grid-cols-[1.12fr_0.94fr]">
            <div className="relative overflow-hidden p-6 md:p-8">
              <div
                className="absolute inset-0 opacity-[0.3]"
                style={{ background: `radial-gradient(circle at top left, ${hexToRgba(sponsor.backgroundColor, 0.4)}, transparent 32%)` }}
              />
              <div className="relative z-[1] space-y-4">
                <SponsorHeader sponsor={sponsor} />
                <div className="flex flex-wrap items-center gap-3">
                  <SponsorLogo
                    name={sponsor.name}
                    logoUrl={sponsor.logoUrl}
                    sizes="44px"
                    className={getLogoFrameClasses(sponsor, variant)}
                    imageClassName={getLogoImageClasses(sponsor)}
                  />
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">{sponsor.badge}</p>
                    <p className="text-sm font-medium text-white/85">{sponsor.trustLabel}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold tracking-tight text-balance md:text-3xl">{sponsor.tagline}</h3>
                  <p className="max-w-2xl text-sm leading-7 text-white/76 md:text-base">{sponsor.description}</p>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/58">Proof Point</p>
                    <p className="text-sm font-medium text-white">{sponsor.proofPoint}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/58">Best Fit</p>
                    <p className="text-sm font-medium text-white">{sponsor.useCase}</p>
                  </div>
                </div>
                <SponsorHighlights sponsor={sponsor} />
                <SponsorActions sponsor={sponsor} />
              </div>
            </div>
            <div className="relative min-h-[260px] border-t border-white/10 lg:min-h-full lg:border-l lg:border-t-0">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_34%),linear-gradient(180deg,rgba(2,6,23,0.12),rgba(2,6,23,0.38))]" />
              <SponsorVisualScene sponsor={sponsor} variant={variant} />
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (variant === 'inline') {
    return (
      <Card
        className="relative my-8 overflow-hidden border border-white/10 text-white shadow-[0_16px_52px_-26px_rgba(2,6,23,0.82)]"
        style={{ background: getModuleBackground(sponsor) }}
      >
        <DismissButton dismissible={dismissible} sponsor={sponsor} onDismiss={() => setDismissed(true)} />
        <CardContent className="grid gap-0 p-0 lg:grid-cols-[1.05fr_0.8fr]">
          <div className="space-y-4 p-5 md:p-6">
            <SponsorHeader sponsor={sponsor} />
            <div className="flex items-center gap-3">
              <SponsorLogo
                name={sponsor.name}
                logoUrl={sponsor.logoUrl}
                sizes="40px"
                className={getLogoFrameClasses(sponsor, variant)}
                imageClassName={getLogoImageClasses(sponsor)}
              />
              <div>
                <p className="text-sm font-semibold text-white">{sponsor.name}</p>
                <p className="text-xs text-white/65">{sponsor.badge}</p>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="text-xl font-bold tracking-tight text-balance">{sponsor.tagline}</h4>
              <p className="text-sm leading-7 text-white/76">{sponsor.description}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/58">Proof Point</p>
                <p className="text-sm font-medium text-white">{sponsor.proofPoint}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/58">Best Fit</p>
                <p className="text-sm font-medium text-white">{sponsor.useCase}</p>
              </div>
            </div>
            <SponsorHighlights sponsor={sponsor} />
            <SponsorActions sponsor={sponsor} />
          </div>
          <div className="relative min-h-[220px] border-t border-white/10 lg:border-l lg:border-t-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_34%),linear-gradient(180deg,rgba(2,6,23,0.12),rgba(2,6,23,0.38))]" />
            <SponsorVisualScene sponsor={sponsor} variant={variant} />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (variant === 'sidebar') {
    return (
      <Card
        className="relative overflow-hidden border border-white/10 text-white shadow-[0_14px_44px_-24px_rgba(2,6,23,0.82)]"
        style={{ background: getModuleBackground(sponsor) }}
      >
        <DismissButton dismissible={dismissible} sponsor={sponsor} onDismiss={() => setDismissed(true)} />
        <CardContent className="space-y-4 p-4">
          <SponsorHeader sponsor={sponsor} />
          <div className="flex items-center gap-3">
            <SponsorLogo
              name={sponsor.name}
              logoUrl={sponsor.logoUrl}
              sizes="40px"
              className={getLogoFrameClasses(sponsor, variant)}
              imageClassName={getLogoImageClasses(sponsor)}
            />
            <div>
              <h4 className="text-sm font-bold text-white">{sponsor.name}</h4>
              <p className="text-xs text-white/65">{sponsor.partnerType}</p>
            </div>
          </div>
          {sponsor.bannerImageUrl && (
            <div className="relative h-32 overflow-hidden rounded-xl border border-white/10 bg-slate-100/5">
              <SponsorImage sponsor={sponsor} variant={variant} className="absolute inset-0" />
            </div>
          )}
          <div className="space-y-2">
            <p className="text-base font-semibold leading-6 text-balance text-white">{sponsor.tagline}</p>
            <p className="text-sm leading-6 text-white/72 line-clamp-3">{sponsor.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {sponsor.highlights.slice(0, 1).map((highlight) => (
              <div key={highlight} className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[11px] font-semibold text-white/80">
                {highlight}
              </div>
            ))}
            <div className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-1.5 text-[11px] font-medium text-white/72">
              {sponsor.useCase}
            </div>
          </div>
          <SponsorActions sponsor={sponsor} compact />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      className="relative mt-8 overflow-hidden border border-white/10 text-white shadow-[0_14px_44px_-24px_rgba(2,6,23,0.82)]"
      style={{ background: getModuleBackground(sponsor) }}
    >
      <DismissButton dismissible={dismissible} sponsor={sponsor} onDismiss={() => setDismissed(true)} />
      <CardContent className="space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <SponsorLogo
              name={sponsor.name}
              logoUrl={sponsor.logoUrl}
              sizes="40px"
              className={getLogoFrameClasses(sponsor, variant)}
              imageClassName={getLogoImageClasses(sponsor)}
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">{sponsor.name}</p>
              <p className="text-xs text-white/65">{getModuleTypeLabel(sponsor.moduleType)} · {sponsor.trustLabel}</p>
            </div>
          </div>
          <div className="shrink-0 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/76">
            Sponsored
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-base font-semibold leading-7 text-white text-balance">{sponsor.tagline}</p>
          <p className="text-sm leading-6 text-white/72">{sponsor.proofPoint}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {sponsor.highlights.slice(0, 1).map((highlight) => (
            <div key={highlight} className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[11px] font-medium text-white/78">
              {highlight}
            </div>
          ))}
          <div className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-1.5 text-[11px] font-medium text-white/72">
            {sponsor.useCase}
          </div>
        </div>

        <SponsorActions sponsor={sponsor} compact />
      </CardContent>
    </Card>
  )
}
