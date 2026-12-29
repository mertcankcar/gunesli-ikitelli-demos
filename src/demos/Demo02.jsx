import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  Star,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Calendar,
  Award,
  Menu,
  X,
  ChevronRight,
  Heart,
  Activity,
  Layers,
} from 'lucide-react';

const PROGRAMS = [
  {
    id: 'reformer',
    code: '01',
    title: 'Reformer Pilates',
    subtitle: 'Aletli Denge & Omurga Stabilizasyonu',
    duration: '50 Dakika',
    capacity: 'Maks. 4 Kişi / Birebir',
    level: 'Başlangıç – İleri',
    description:
      'Yay direnci eşliğinde omurgayı destekleyen derin kas gruplarını aktive eder. Postür bozuklukları, bel-boyun hassasiyetleri ve güvenli sıkılaşma için kişiye özel yay ayarlarıyla uygulanır.',
    benefits: [
      'Skolyoz ve kifoz destekleyici omurga hizalaması',
      'Eklem dostu, darbesiz direnç çalışması',
      'Core (merkez) güçlenme ve esneklik artışı',
    ],
    schedule: [
      { day: 'Pazartesi', slots: ['09:30', '13:00', '18:30', '19:45'] },
      { day: 'Çarşamba', slots: ['10:00', '14:00', '18:30', '20:00'] },
      { day: 'Cuma', slots: ['09:30', '12:30', '17:30', '19:00'] },
    ],
  },
  {
    id: 'mat',
    code: '02',
    title: 'Mat Pilates',
    subtitle: 'Vücut Ağırlığı ile Nefes & Kontrol',
    duration: '50 Dakika',
    capacity: 'Butik Grup (Maks. 6 Kişi)',
    level: 'Tüm Seviyeler',
    description:
      'Kendi vücut ağırlığınız, pilates çemberi ve direnç bantları ile nefes koordinasyonunu merkeze alan temel kontrol çalışması. Günlük duruş farkındalığını kalıcı hale getirir.',
    benefits: [
      'Diyafram nefesi ve zihin-beden koordinasyonu',
      'Karın, sırt ve kalça bölgesinde dengeli sıkılaşma',
      'Masa başı çalışanlar için omuz ve sırt rahatlaması',
    ],
    schedule: [
      { day: 'Salı', slots: ['10:30', '14:30', '18:00', '19:30'] },
      { day: 'Perşembe', slots: ['10:30', '15:00', '18:00', '19:30'] },
      { day: 'Cumartesi', slots: ['10:00', '11:30', '13:30'] },
    ],
  },
  {
    id: 'hamile',
    code: '03',
    title: 'Hamile Pilatesi',
    subtitle: 'Trimester Odaklı Güvenli Hareket',
    duration: '45 Dakika',
    capacity: 'Birebir veya 2 Kişilik',
    level: 'Doktor Onaylı / 12. Hafta+',
    description:
      'Gebelik sürecinde değişen ağırlık merkezine bağlı bel ve sırt ağrılarını hafifletmeye, pelvik taban kaslarını doğuma hazırlamaya yönelik tamamen güvenli ve kontrollü seanslar.',
    benefits: [
      'Pelvik taban farkındalığı ve doğuma hazırlık nefesi',
      'Gebelik kaynaklı bel ve kalça gerginliğini azaltma',
      'Ödem ve dolaşım destekleyici nazik mobilite',
    ],
    schedule: [
      { day: 'Pazartesi', slots: ['11:00', '14:00', '16:30'] },
      { day: 'Çarşamba', slots: ['11:30', '14:30', '16:30'] },
      { day: 'Cumartesi', slots: ['11:00', '13:00'] },
    ],
  },
];

const GOALS = [
  {
    id: 'durus',
    label: 'Duruş Düzeltme',
    detail: 'Kamburluk, omuz düşüklüğü ve omurga hizalaması',
    icon: Layers,
  },
  {
    id: 'sikilasma',
    label: 'Sıkılaşma',
    detail: 'İncelme, core güçlendirme ve kas tonusu',
    icon: Sparkles,
  },
  {
    id: 'rahatlama',
    label: 'Bel/Boyun Rahatlama',
    detail: 'Masa başı ağrıları ve eklem mobilitesi',
    icon: Heart,
  },
];

const TIME_SLOTS = [
  { id: 'sabah', label: 'Sabah', hours: '09:00 – 12:00', note: 'Güne enerjik başlangıç' },
  { id: 'ogle', label: 'Öğle', hours: '12:00 – 16:00', note: 'Sakin stüdyo saatleri' },
  { id: 'aksam', label: 'Akşam', hours: '17:00 – 21:00', note: 'İş çıkışı yenilenme' },
];

const REVIEWS = [
  {
    author: 'Elif K.',
    tag: 'Reformer Pilates',
    text: 'Güneşli’de bu kadar temiz, ferah ve gerçekten postür analizi yaparak ders veren başka bir yer görmedim. 2 ayda bel ağrılarım neredeyse tamamen geçti.',
  },
  {
    author: 'Seda T.',
    tag: 'Hamile Pilatesi',
    text: 'Hamileliğimin 16. haftasından doğuma kadar devam ettim. Her hareketi tek tek kontrol ederek güvenli hissettiriyorlar. Adı gibi gerçekten Safe Studio.',
  },
  {
    author: 'Merve A.',
    tag: 'Birebir Ders',
    text: 'Kalabalık spor salonlarından bunalanlar için mükemmel. Hijyen, ilgi ve eğitmen kalitesi 5 yıldızı sonuna kadar hak ediyor.',
  },
];

export default function Demo02({ lead }) {
  const [agencyBarVisible, setAgencyBarVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Weekly Session & Goal Picker state
  const [selectedProgram, setSelectedProgram] = useState('reformer');
  const [selectedGoal, setSelectedGoal] = useState('durus');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('aksam');
  const [visitorName, setVisitorName] = useState('');

  // Interactive Program Schedule Tab state
  const [activeProgramTab, setActiveProgramTab] = useState('reformer');

  const businessName = lead?.name || 'Pilates Safe Studio';
  const phoneDisplay = lead?.phone || '0553 142 15 14';
  const waNumber = '905531421514';
  const addressText = lead?.address || 'Güneşli, 1245. Sk. No: 28/11, 34212 Bağcılar/İstanbul';

  const currentProgramObj = PROGRAMS.find((p) => p.id === selectedProgram) || PROGRAMS[0];
  const currentGoalObj = GOALS.find((g) => g.id === selectedGoal) || GOALS[0];
  const currentTimeObj = TIME_SLOTS.find((t) => t.id === selectedTimeSlot) || TIME_SLOTS[2];
  const activeTabObj = PROGRAMS.find((p) => p.id === activeProgramTab) || PROGRAMS[0];

  const buildTrialWhatsAppUrl = () => {
    const namePart = visitorName.trim() ? `Merhaba, ben ${visitorName.trim()}. ` : 'Merhaba, ';
    const msg = `${namePart}${businessName} için deneme dersi planlamak istiyorum.\n• Program: ${currentProgramObj.title}\n• Hedefim: ${currentGoalObj.label}\n• Uygun Zaman: ${currentTimeObj.label} (${currentTimeObj.hours})\nMüsaitlik bilgisi paylaşabilir misiniz?`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
  };

  const buildDirectWhatsAppUrl = (customText) => {
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(customText)}`;
  };

  const agencyWaUrl = `https://wa.me/905457880235?text=${encodeURIComponent(
    `Merhaba, ${businessName} için hazırlanan özel tasarım demoyu inceledim. Anahtar teslim web sitesi hakkında bilgi almak istiyorum.`
  )}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] selection:bg-[#3F6212] selection:text-[#FAF9F6] antialiased">
      {/* Dismissible Agency Demo Bar */}
      {agencyBarVisible && (
        <div className="sticky top-0 z-50 border-b border-[#1C1917]/15 bg-[#1C1917] text-[#FAF9F6]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#84CC16]" />
              <span className="font-medium tracking-wide">
                Özel Tasarım Demo: <strong className="font-semibold">{businessName}</strong> · Anahtar Teslim:{' '}
                <span className="text-[#D9F99D]">7.500 TL</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={agencyWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#FAF9F6]/25 bg-[#3F6212] px-3 py-1 text-[11px] font-medium tracking-wide text-[#FAF9F6] transition-colors hover:bg-[#4D7C0F]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>0545 788 02 35</span>
              </a>
              <button
                type="button"
                onClick={() => setAgencyBarVisible(false)}
                aria-label="Demo bilgisini kapat"
                className="p-1 text-[#FAF9F6]/70 transition-colors hover:text-[#FAF9F6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Swiss Grid Header */}
      <header className="border-b border-[#1C1917]/15 bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <a href="#top" className="group flex items-baseline gap-3">
            <span className="font-display-serif text-xl tracking-tight text-[#1C1917] sm:text-2xl">
              Pilates Safe Studio
            </span>
            <span className="hidden border-l border-[#1C1917]/20 pl-3 text-[11px] uppercase tracking-[0.2em] text-[#3F6212] sm:inline-block">
              Güneşli · İstanbul
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.15em] md:flex">
            <a href="#programlar" className="transition-colors hover:text-[#3F6212]">
              Programlar
            </a>
            <a href="#planlayici" className="transition-colors hover:text-[#3F6212]">
              Deneme Dersi
            </a>
            <a href="#yorumlar" className="transition-colors hover:text-[#3F6212]">
              Yorumlar
            </a>
            <a href="#iletisim" className="transition-colors hover:text-[#3F6212]">
              İletişim
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:+${waNumber}`}
              className="hidden items-center gap-2 border border-[#1C1917]/20 px-4 py-2 text-xs font-medium tracking-wider transition-colors hover:border-[#1C1917] sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#3F6212]" />
              <span>{phoneDisplay}</span>
            </a>
            <a
              href="#planlayici"
              className="hidden bg-[#1C1917] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#3F6212] sm:inline-flex"
            >
              Randevu Al
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menüyü aç"
              className="border border-[#1C1917]/20 p-2 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#1C1917]/15 bg-[#FAF9F6] px-4 py-4 md:hidden">
            <div className="flex flex-col divide-y divide-[#1C1917]/10 text-sm">
              <a
                href="#programlar"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 font-medium"
              >
                Programlar & Takvim
              </a>
              <a
                href="#planlayici"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 font-medium"
              >
                Deneme Dersi Planlayıcı
              </a>
              <a
                href="#yorumlar"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 font-medium"
              >
                Üye Yorumları (5.0★)
              </a>
              <a
                href="#iletisim"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 font-medium"
              >
                Adres & İletişim
              </a>
              <a
                href={`tel:+${waNumber}`}
                className="mt-2 flex items-center justify-center gap-2 border border-[#1C1917] py-3 font-medium"
              >
                <Phone className="h-4 w-4 text-[#3F6212]" />
                <span>{phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section — Swiss Editorial Grid */}
      <section id="top" className="border-b border-[#1C1917]/15">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Editorial Column */}
            <div className="flex flex-col justify-between border-b border-[#1C1917]/15 px-4 py-12 sm:px-6 lg:col-span-8 lg:border-b-0 lg:border-r lg:px-8 lg:py-20">
              <div>
                <div className="mb-8 flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 border border-[#3F6212]/40 bg-[#3F6212]/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3F6212]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Güvenli & Kişiye Özel Pilates
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1917]/75">
                    <Star className="h-3.5 w-3.5 fill-[#3F6212] text-[#3F6212]" />
                    <strong>5.0</strong> (40 Doğrulanmış Google Yorumu)
                  </span>
                </div>

                <h1 className="font-display-serif text-4xl leading-[1.04] tracking-tight text-[#1C1917] sm:text-6xl lg:text-[4.5rem]">
                  Bilinçli hareket,
                  <br />
                  <span className="italic text-[#3F6212]">dengeli</span> omurga.
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#1C1917]/75 sm:text-lg">
                  Güneşli’de kalabalıktan uzak, hijyenik ve postür analizi temelli butik stüdyo. Reformer, Mat ve
                  Hamile Pilatesi seanslarında bedeninize zarar vermeden güçlenin.
                </p>
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#planlayici"
                  className="inline-flex items-center justify-center gap-3 bg-[#1C1917] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF9F6] transition-colors hover:bg-[#3F6212]"
                >
                  <span>Deneme Dersi Planla</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={buildDirectWhatsAppUrl(
                    `Merhaba ${businessName}, stüdyonuz ve ders saatleri hakkında bilgi almak istiyorum.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 border border-[#1C1917]/25 bg-transparent px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] transition-colors hover:border-[#3F6212] hover:text-[#3F6212]"
                >
                  <MessageCircle className="h-4 w-4 text-[#3F6212]" />
                  <span>WhatsApp’tan Yazın</span>
                </a>
              </div>
            </div>

            {/* Right Architectural Spec Column */}
            <div className="grid grid-cols-1 divide-y divide-[#1C1917]/15 lg:col-span-4">
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C1917]/50">
                  01 / Stüdyo Yaklaşımı
                </span>
                <div className="mt-4">
                  <p className="font-display-serif text-2xl text-[#1C1917]">Maksimum 4 Kişi</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1917]/70">
                    Her seans öncesi duruş ve hareket kapasitesi gözetilir; eğitmeniniz her tekrarı birebir
                    takip eder.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C1917]/50">
                  02 / Lokasyon
                </span>
                <div className="mt-4">
                  <p className="flex items-start gap-2 text-sm font-medium leading-relaxed text-[#1C1917]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3F6212]" />
                    <span>{addressText}</span>
                  </p>
                  <p className="mt-2 text-xs text-[#1C1917]/60">
                    Basın Ekspres ve Güneşli merkez aksına birkaç dakika mesafede.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between bg-[#3F6212]/[0.04] p-6 sm:p-8">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3F6212]">
                    Google Puanı
                  </span>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display-serif text-4xl text-[#1C1917]">5.0</span>
                    <span className="text-xs text-[#1C1917]/65">/ 5.0 · 40 Yorum</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[#3F6212] text-[#3F6212]" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Metrics Strip */}
      <section className="border-b border-[#1C1917]/15 bg-[#FAF9F6]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#1C1917]/15 sm:grid-cols-4 sm:divide-y-0">
          <div className="p-6 sm:px-8">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1917]/55">Ekipman</p>
            <p className="mt-1 font-display-serif text-xl sm:text-2xl">Reformer & Cadillac</p>
          </div>
          <div className="p-6 sm:px-8">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1917]/55">Uzmanlık</p>
            <p className="mt-1 font-display-serif text-xl sm:text-2xl">Postür & Hamile</p>
          </div>
          <div className="p-6 sm:px-8">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1917]/55">Seans Süresi</p>
            <p className="mt-1 font-display-serif text-xl sm:text-2xl">45 – 50 Dakika</p>
          </div>
          <div className="p-6 sm:px-8">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1917]/55">İlk Adım</p>
            <p className="mt-1 font-display-serif text-xl text-[#3F6212] sm:text-2xl">Postür Analizi</p>
          </div>
        </div>
      </section>

      {/* Interactive Program & Weekly Schedule Explorer */}
      <section id="programlar" className="border-b border-[#1C1917]/15">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 border-b border-[#1C1917]/15 pb-8 md:flex-row md:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3F6212]">
                Programlar & Haftalık Akış
              </span>
              <h2 className="mt-3 font-display-serif text-3xl tracking-tight sm:text-5xl">
                İhtiyacınıza göre şekillenen seanslar.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {PROGRAMS.map((prog) => {
                const isActive = activeProgramTab === prog.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => setActiveProgramTab(prog.id)}
                    className={`border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                      isActive
                        ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF9F6]'
                        : 'border-[#1C1917]/20 bg-transparent text-[#1C1917] hover:border-[#3F6212] hover:text-[#3F6212]'
                    }`}
                  >
                    {prog.code} · {prog.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Program Detail Grid */}
          <div className="mt-8 grid grid-cols-1 border border-[#1C1917]/15 lg:grid-cols-12">
            <div className="border-b border-[#1C1917]/15 p-6 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3F6212]">
                  {activeTabObj.code} — {activeTabObj.subtitle}
                </span>
                <span className="border border-[#1C1917]/15 px-2.5 py-1 text-[11px] font-medium">
                  {activeTabObj.duration}
                </span>
              </div>

              <h3 className="mt-4 font-display-serif text-3xl sm:text-4xl">{activeTabObj.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-[#1C1917]/75">{activeTabObj.description}</p>

              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#1C1917]/15 pt-6 sm:grid-cols-2">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#1C1917]/50">Kontenjan</span>
                  <p className="mt-1 text-sm font-semibold">{activeTabObj.capacity}</p>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#1C1917]/50">Seviye</span>
                  <p className="mt-1 text-sm font-semibold">{activeTabObj.level}</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3 border-t border-[#1C1917]/15 pt-6">
                {activeTabObj.benefits.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#1C1917]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3F6212]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Sample Weekly Slots */}
            <div className="flex flex-col justify-between bg-[#1C1917]/[0.02] p-6 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-[#1C1917]/15 pb-4">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
                    <Calendar className="h-4 w-4 text-[#3F6212]" />
                    Haftalık Örnek Seans Saatleri
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  {activeTabObj.schedule.map((row) => (
                    <div key={row.day} className="border-b border-[#1C1917]/10 pb-4 last:border-b-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917]/70">
                        {row.day}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {row.slots.map((time) => (
                          <span
                            key={time}
                            className="border border-[#1C1917]/20 bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#1C1917]"
                          >
                            {time}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-[#1C1917]/15 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProgram(activeTabObj.id);
                    const el = document.getElementById('planlayici');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex w-full items-center justify-between bg-[#3F6212] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6] transition-colors hover:bg-[#1C1917]"
                >
                  <span>{activeTabObj.title} İçin Deneme Seç</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Trial Session & Goal Picker */}
      <section id="planlayici" className="border-b border-[#1C1917]/15 bg-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Heading */}
            <div className="lg:col-span-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3F6212]">
                Kişisel Seans Planlayıcı
              </span>
              <h2 className="mt-3 font-display-serif text-3xl tracking-tight sm:text-4xl">
                Hedefinizi ve saatinizi seçin, size özel planı oluşturalım.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#1C1917]/70">
                Aşağıdaki 3 adımı işaretlediğinizde tercihiniz otomatik olarak WhatsApp mesajına dönüştürülür;
                eğitmenlerimiz size en uygun seans saatini anında teyit eder.
              </p>

              <div className="mt-8 border border-[#1C1917]/15 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3F6212]">
                  Seçiminizin Özeti
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between border-b border-[#1C1917]/10 pb-2">
                    <dt className="text-[#1C1917]/60">Program</dt>
                    <dd className="font-semibold">{currentProgramObj.title}</dd>
                  </div>
                  <div className="flex justify-between border-b border-[#1C1917]/10 pb-2">
                    <dt className="text-[#1C1917]/60">Hedef</dt>
                    <dd className="font-semibold">{currentGoalObj.label}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#1C1917]/60">Zaman</dt>
                    <dd className="font-semibold">
                      {currentTimeObj.label} ({currentTimeObj.hours})
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Interactive Picker */}
            <div className="border border-[#1C1917]/15 lg:col-span-8">
              {/* Step 1: Program */}
              <div className="border-b border-[#1C1917]/15 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917]/60">
                  1. Program Türü
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {PROGRAMS.map((prog) => {
                    const active = selectedProgram === prog.id;
                    return (
                      <button
                        key={prog.id}
                        type="button"
                        onClick={() => setSelectedProgram(prog.id)}
                        className={`flex flex-col items-start border p-4 text-left transition-colors ${
                          active
                            ? 'border-[#3F6212] bg-[#3F6212]/10 text-[#1C1917]'
                            : 'border-[#1C1917]/15 bg-transparent hover:border-[#1C1917]/40'
                        }`}
                      >
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3F6212]">
                          {prog.code}
                        </span>
                        <span className="mt-1 font-display-serif text-lg">{prog.title}</span>
                        <span className="mt-1 text-xs text-[#1C1917]/65">{prog.duration}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Goal */}
              <div className="border-b border-[#1C1917]/15 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917]/60">
                  2. Öncelikli Hedefiniz
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {GOALS.map((goal) => {
                    const Icon = goal.icon;
                    const active = selectedGoal === goal.id;
                    return (
                      <button
                        key={goal.id}
                        type="button"
                        onClick={() => setSelectedGoal(goal.id)}
                        className={`flex flex-col items-start border p-4 text-left transition-colors ${
                          active
                            ? 'border-[#3F6212] bg-[#3F6212]/10 text-[#1C1917]'
                            : 'border-[#1C1917]/15 bg-transparent hover:border-[#1C1917]/40'
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${active ? 'text-[#3F6212]' : 'text-[#1C1917]/60'}`} />
                        <span className="mt-2.5 text-sm font-semibold">{goal.label}</span>
                        <span className="mt-1 text-xs leading-relaxed text-[#1C1917]/65">{goal.detail}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Time Slot & Name */}
              <div className="border-b border-[#1C1917]/15 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917]/60">
                  3. Tercih Ettiğiniz Zaman Dilimi
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedTimeSlot === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedTimeSlot(slot.id)}
                        className={`flex flex-col items-start border p-4 text-left transition-colors ${
                          active
                            ? 'border-[#3F6212] bg-[#3F6212]/10 text-[#1C1917]'
                            : 'border-[#1C1917]/15 bg-transparent hover:border-[#1C1917]/40'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span className="text-sm font-semibold">{slot.label}</span>
                          <Clock className="h-3.5 w-3.5 text-[#3F6212]" />
                        </div>
                        <span className="mt-1 text-xs font-medium text-[#1C1917]/80">{slot.hours}</span>
                        <span className="mt-1 text-[11px] text-[#1C1917]/55">{slot.note}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="visitor-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917]/65"
                  >
                    Adınız Soyadınız (İsteğe Bağlı)
                  </label>
                  <input
                    id="visitor-name"
                    type="text"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Örn: Zeynep Yılmaz"
                    className="mt-2 w-full border border-[#1C1917]/20 bg-transparent px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#1C1917]/35 focus:border-[#3F6212] focus:outline-none"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="flex flex-col items-start justify-between gap-4 bg-[#1C1917]/[0.02] p-6 sm:flex-row sm:items-center sm:p-8">
                <p className="text-xs leading-relaxed text-[#1C1917]/65">
                  Mesajınız doğrudan <strong>{phoneDisplay}</strong> numaralı stüdyo WhatsApp hattına iletilir.
                </p>
                <a
                  href={buildTrialWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2.5 bg-[#1C1917] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6] transition-colors hover:bg-[#3F6212] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp ile Deneme Talep Et</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section (5.0★ · 40 Yorum) */}
      <section id="yorumlar" className="border-b border-[#1C1917]/15">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1C1917]/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3F6212]">
                Üye Deneyimleri
              </span>
              <h2 className="mt-3 font-display-serif text-3xl tracking-tight sm:text-5xl">
                40 yorumda 5.0 tam puan.
              </h2>
            </div>
            <div className="flex items-center gap-2 border border-[#1C1917]/15 px-4 py-2 text-xs font-medium">
              <Award className="h-4 w-4 text-[#3F6212]" />
              <span>Google Haritalar Doğrulanmış Puan</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#1C1917]/15 border border-[#1C1917]/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {REVIEWS.map((rev, idx) => (
              <article key={idx} className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, sIdx) => (
                        <Star key={sIdx} className="h-3.5 w-3.5 fill-[#3F6212] text-[#3F6212]" />
                      ))}
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.15em] text-[#1C1917]/50">
                      {rev.tag}
                    </span>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-[#1C1917]/80">“{rev.text}”</p>
                </div>
                <p className="mt-6 border-t border-[#1C1917]/10 pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917]">
                  {rev.author}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location Footer */}
      <footer id="iletisim" className="bg-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border border-[#1C1917]/15 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3F6212]">
                Stüdyo Ziyareti
              </span>
              <h2 className="mt-3 font-display-serif text-3xl tracking-tight">Pilates Safe Studio</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1C1917]/70">
                Güneşli’deki butik stüdyomuzu ders öncesi ziyaret edebilir, eğitmenlerimizle tanışıp postür
                değerlendirmesi için randevu oluşturabilirsiniz.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`tel:+${waNumber}`}
                  className="inline-flex items-center gap-2 bg-[#1C1917] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF9F6] transition-colors hover:bg-[#3F6212]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{phoneDisplay}</span>
                </a>
                <a
                  href={buildDirectWhatsAppUrl(
                    `Merhaba ${businessName}, adres tarifi ve ders saatleri için yazıyorum.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#1C1917]/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:border-[#3F6212] hover:text-[#3F6212]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#3F6212]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-[#1C1917]/15 pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C1917]/50">
                  Açık Adres
                </p>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-[#1C1917]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3F6212]" />
                  <span>{addressText}</span>
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${businessName} ${addressText}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#3F6212] hover:underline"
                >
                  <span>Haritada Aç</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C1917]/50">
                  Çalışma Saatleri
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-[#1C1917]/80">
                  <li className="flex justify-between">
                    <span>Hafta İçi</span>
                    <span className="font-medium">09:00 – 21:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Cumartesi</span>
                    <span className="font-medium">09:30 – 17:00</span>
                  </li>
                  <li className="flex justify-between text-[#1C1917]/50">
                    <span>Pazar</span>
                    <span>Randevulu Özel Ders</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-[#1C1917]/55 sm:flex-row">
            <p>© {new Date().getFullYear()} {businessName} · Güneşli, Bağcılar / İstanbul</p>
            <p className="flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-[#3F6212]" />
              <span>Reformer · Mat · Hamile Pilatesi</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
