import React, { useMemo, useState } from 'react'
import {
  Phone,
  MapPin,
  Star,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  Clock,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react'
import leads from '../leads.json'
import { SECTOR_CONFIG } from './sectorConfig'

import Demo01 from './demos/Demo01'
import Demo02 from './demos/Demo02'
import Demo03 from './demos/Demo03'
import Demo04 from './demos/Demo04'
import Demo05 from './demos/Demo05'
import Demo06 from './demos/Demo06'
import Demo07 from './demos/Demo07'
import Demo08 from './demos/Demo08'
import Demo09 from './demos/Demo09'
import Demo10 from './demos/Demo10'

const BESPOKE_DEMOS = {
  'gunesl-7-24-ac-l-veter-ner-b-yopat-veter-n': Demo01,
  'pilates-safe-studio': Demo02,
  'df-d-s-gunesl-pol-kl-n-g': Demo03,
  'soylu-kalip-makina': Demo04,
  'sunfizyo-guneslipark-pilates': Demo05,
  'zeyn-guzellik-salonu': Demo06,
  'diyetisyen-ezgi-sen-beslenme-ve-danismanli': Demo07,
  'gunduz-hukuk-burosu-bagcilar-bosanma-avuka': Demo08,
  'kamil-makina-kalip-seti-cnc-derin-delik-bo': Demo09,
  'burcu-sanli-vip-ha-r-makeup-stud-o-gelin-k': Demo10,
}

const AGENCY_PHONE_RAW = '905457880235'
const AGENCY_PHONE_DISPLAY = '0545 788 02 35'

function toWaNumber(phoneE164, fallbackPhone) {
  if (phoneE164) return phoneE164.replace(/\D/g, '')
  const digits = (fallbackPhone || '').replace(/\D/g, '')
  return digits.startsWith('0') ? `90${digits.slice(1)}` : digits
}

function buildSalesPitch(lead, baseUrl) {
  const cleanBase = baseUrl.replace(/\/+$/, '')
  const demoUrl = `${cleanBase}/${lead.slug}`
  return `Merhaba, ${lead.name} için Google Haritalar kaydınızı incelerken aktif bir web sitenizin olmadığını fark ettim (${lead.rating ? `${lead.rating}★ puan ve ${lead.review_count} yorumunuz varken` : 'bölgenizde arama yapan müşteriler için'} büyük bir potansiyel).\n\nSize özel mobil uyumlu, WhatsApp randevu/teklif butonlu bir demo site hazırladım. Buradan inceleyebilirsiniz:\n${demoUrl}\n\nBeğenirseniz kendi alan adınızla birlikte anahtar teslim 7.500 TL'ye hemen yayına alabiliriz. Detaylar için bana bu numaradan (0545 788 02 35) yazabilirsiniz.`
}

function DemoPage({ lead }) {
  const cfg = SECTOR_CONFIG[lead.sector] || SECTOR_CONFIG.pro
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [sent, setSent] = useState(false)
  const [showBanner, setShowBanner] = useState(true)

  const bizWa = toWaNumber(lead.phone_e164, lead.phone)
  const agencyWaText = encodeURIComponent(
    `Merhaba, ${lead.name} için hazırladığınız demoyu inceledim. 7.500 TL web sitesi paketi hakkında görüşmek istiyorum.`
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = encodeURIComponent(
      `Merhaba ${lead.name}, web siteniz üzerinden yazıyorum.\nAd Soyad: ${name || '-'}\nTelefon: ${phone || '-'}\nNot: ${note || 'Bilgi ve randevu/teklif almak istiyorum.'}`
    )
    setSent(true)
    window.open(`https://wa.me/${bizWa}?text=${msg}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className={`min-h-screen ${cfg.bgPage}`}>
      {showBanner && (
        <div className="sticky top-0 z-50 border-b border-amber-300/60 bg-amber-50/95 px-4 py-2.5 text-xs text-amber-950 backdrop-blur sm:text-sm">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-medium">
              <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />
              <span>
                <strong>Özel Demo:</strong> Bu web sitesi <strong>{lead.name}</strong> için hazırlanmıştır · Anahtar Teslim: <strong>7.500 TL</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/${AGENCY_PHONE_RAW}?text=${agencyWaText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Siteyi Onayla ({AGENCY_PHONE_DISPLAY})
              </a>
              <button
                onClick={() => setShowBanner(false)}
                className="rounded px-2 py-1 text-xs text-amber-800 hover:bg-amber-200/60"
              >
                Gizle
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="border-b border-black/5 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <span className={`text-lg font-bold tracking-tight sm:text-xl ${cfg.displayFont}`}>
              {lead.name}
            </span>
            <p className="text-xs text-slate-500">{cfg.label}</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${lead.phone_e164 || lead.phone}`}
              className="hidden items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-950 sm:inline-flex"
            >
              <Phone className="h-4 w-4" />
              {lead.phone}
            </a>
            <a
              href={`https://wa.me/${bizWa}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${cfg.accentBg}`}
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <section className={`bg-gradient-to-br ${cfg.heroGradient} py-16 sm:py-24`}>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/90 ring-1 ring-white/20">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              {cfg.badge}
            </div>
            <h1 className={`text-3xl font-bold leading-tight tracking-tight sm:text-5xl ${cfg.displayFont}`}>
              {cfg.headline(lead.name)}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {cfg.subheadline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#iletisim"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-slate-100"
              >
                {cfg.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#hizmetler"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {cfg.ctaSecondary}
              </a>
            </div>
            {lead.rating && (
              <div className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white/10 px-4 py-2.5 text-sm ring-1 ring-white/15">
                <div className="flex items-center gap-1 text-amber-300">
                  <Star className="h-4 w-4 fill-amber-300" />
                  <span className="font-bold text-white">{lead.rating}</span>
                </div>
                <span className="text-white/75">
                  Google Haritalar üzerinde <strong>{lead.review_count || 1}+</strong> doğrulanmış müşteri yorumu
                </span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
              <h2 className="text-lg font-bold">Hızlı İletişim & Konum</h2>
              <div className="mt-5 space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                  <span>{lead.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-slate-400" />
                  <a href={`tel:${lead.phone_e164 || lead.phone}`} className="font-semibold text-slate-900">
                    {lead.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-slate-400" />
                  <span>Hafta içi & Cumartesi: 09:00 – 19:30</span>
                </div>
              </div>
              <a
                href={`https://wa.me/${bizWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition ${cfg.accentBg}`}
              >
                <MessageCircle className="h-4 w-4" />
                Doğrudan WhatsApp'tan Yazın
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="hizmetler" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${cfg.accentSoft}`}>
            Hizmetlerimiz
          </span>
          <h2 className={`mt-3 text-2xl font-bold sm:text-4xl ${cfg.displayFont}`}>
            Neden {lead.name}?
          </h2>
          <p className="mt-2 text-slate-600">
            İhtiyaçlarınıza özel, şeffaf ve yüksek kaliteli hizmet anlayışıyla yanınızdayız.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.services.map((srv) => (
            <div
              key={srv.title}
              className={`rounded-2xl border ${cfg.accentBorder} bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
            >
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
              <h3 className="mt-4 text-base font-bold text-slate-900">{srv.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{srv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="iletisim" className="border-t border-black/5 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className={`text-2xl font-bold sm:text-3xl ${cfg.displayFont}`}>{cfg.formTitle}</h2>
            <p className="mt-3 text-slate-600">
              Formu doldurduğunuzda talebiniz doğrudan <strong>{lead.phone}</strong> WhatsApp hattımıza iletilir.
            </p>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">{lead.name}</p>
              <p className="mt-1">{lead.address}</p>
              <p className="mt-2 font-medium">Telefon: {lead.phone}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
            <div>
              <label className="block text-sm font-medium text-slate-700">Adınız Soyadınız</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Örn. Ahmet Yılmaz"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Telefon Numaranız</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="05XX XXX XX XX"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Mesajınız</label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={cfg.formPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition ${cfg.accentBg}`}
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp ile Gönder
            </button>
            {sent && (
              <p className="text-center text-xs font-medium text-emerald-700">
                WhatsApp penceresi açıldı! Mesajı göndererek işlemi tamamlayabilirsiniz.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-950 py-8 text-center text-xs text-slate-400">
        <p>© 2026 {lead.name} · Tüm hakları saklıdır.</p>
      </footer>
    </div>
  )
}

function DirectoryPage() {
  const [sectorFilter, setSectorFilter] = useState('all')
  const [copiedSlug, setCopiedSlug] = useState(null)
  const baseUrl = typeof window !== 'undefined' ? window.location.origin + window.location.pathname.replace(/\/+$/, '') : ''

  const filtered = useMemo(() => {
    const base = sectorFilter === 'all' ? leads : leads.filter((l) => l.sector === sectorFilter)
    return [...base].sort((a, b) => (BESPOKE_DEMOS[b.slug] ? 1 : 0) - (BESPOKE_DEMOS[a.slug] ? 1 : 0))
  }, [sectorFilter])

  const copyPitch = (lead) => {
    navigator.clipboard.writeText(buildSalesPitch(lead, baseUrl))
    setCopiedSlug(lead.slug)
    setTimeout(() => setCopiedSlug(null), 1800)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
              10 Özel Tasarım (Cinematic UI) + {leads.length - 10} Hazır Demo
            </span>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              Güneşli & İkitelli OSB Özel Web Demo Paneli
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              İletişim / Teklif Hattı: <strong className="text-white">{AGENCY_PHONE_DISPLAY}</strong> · Paket: <strong>7.500 TL</strong>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              ['all', 'Tümü'],
              ['vet', 'Veteriner'],
              ['pilates', 'Pilates'],
              ['health', 'Sağlık'],
              ['beauty', 'Güzellik'],
              ['pro', 'Hukuk/Eğitim'],
              ['industrial', 'İkitelli OSB'],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setSectorFilter(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  sectorFilter === key
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((lead) => {
            const isBespoke = Boolean(BESPOKE_DEMOS[lead.slug])
            return (
              <div
                key={lead.slug}
                className={`flex flex-col justify-between rounded-2xl border p-5 ${
                  isBespoke
                    ? 'border-emerald-500/50 bg-slate-900'
                    : 'border-slate-800 bg-slate-900/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-slate-800 px-2 py-0.5 font-medium text-emerald-300">
                        {SECTOR_CONFIG[lead.sector]?.label}
                      </span>
                      {isBespoke && (
                        <span className="rounded bg-amber-500/20 px-2 py-0.5 font-semibold text-amber-300">
                          Özel Tasarım
                        </span>
                      )}
                    </div>
                    {lead.rating && (
                      <span>
                        ★ {lead.rating} ({lead.review_count})
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 text-base font-bold text-white">{lead.name}</h2>
                  <p className="mt-1 text-xs text-slate-400">{lead.address}</p>
                  <p className="mt-2 font-mono text-sm text-emerald-400">{lead.phone}</p>
                </div>
                <div className="mt-4 flex gap-2 border-t border-slate-800 pt-4">
                  <a
                    href={lead.slug}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-950 hover:bg-slate-200"
                  >
                    Demoyu Aç
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    onClick={() => copyPitch(lead)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                  >
                    {copiedSlug === lead.slug ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedSlug === lead.slug ? 'Kopyalandı' : 'Mesaj'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const path = typeof window !== 'undefined' ? window.location.pathname.replace(/^\/+|\/+$/g, '') : ''
  const slugSegment = path.split('/').pop() || ''
  const matchedLead = useMemo(() => leads.find((l) => l.slug === slugSegment), [slugSegment])

  if (matchedLead) {
    const BespokeComponent = BESPOKE_DEMOS[matchedLead.slug]
    if (BespokeComponent) {
      return <BespokeComponent lead={matchedLead} />
    }
    return <DemoPage lead={matchedLead} />
  }
  return <DirectoryPage />
}
