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
  Activity,
  Heart,
  Layers,
  Zap,
} from 'lucide-react';

const FOCUS_PROGRAMS = [
  {
    id: 'bel-fitik',
    label: 'Bel & Fıtık',
    badge: 'En Çok Tercih Edilen',
    subtitle: 'Lomber Stabilizasyon & Klinik Reformer',
    description:
      'Bel fıtığı, kanal daralması ve kronik bel ağrılarında omurga üzerindeki baskıyı azaltmaya yönelik fizyoterapist eşliğinde kişiye özel klinik pilates ve manuel terapi protokolü.',
    duration: '50 Dakika · Birebir Seans',
    frequency: 'Haftada 2 - 3 Seans',
    recommendedPlan: '12 Seanslık Omurga Rahatlama Paketi',
    focusPoints: [
      'Derin core (transversus abdominis) aktivasyonu',
      'Omurga dekompresyonu ve pelvis hizalaması',
      'Günlük yaşam ergonomi ve yük kaldırma eğitimi',
    ],
    idealFor: 'Masa başı çalışanlar, bel fıtığı başlangıcı veya cerrahi sonrası toparlanma',
  },
  {
    id: 'boyun-durus',
    label: 'Boyun & Duruş',
    badge: 'Ofis & Postür Odaklı',
    subtitle: 'Servikal Mobilizasyon & Postür Analizi',
    description:
      'Boyun düzleşmesi, kulunç ağrıları ve ileri baş postürüne (text neck) karşı üst sırt kaslarını güçlendiren, göğüs kafesini açan kinetik esneme ve reformer çalışması.',
    duration: '50 Dakika · Birebir veya Düet',
    frequency: 'Haftada 2 Seans',
    recommendedPlan: '8 Seanslık Postür Yenileme Programı',
    focusPoints: [
      'Servikal ve torasik omurga mobilizasyonu',
      'Skapular stabilizasyon ve omuz kuşağı dengesi',
      'Nefes farkındalığı ile gerilim azaltma',
    ],
    idealFor: 'Bilgisayar başında uzun saatler geçirenler, baş ağrısı ve omuz tutulması yaşayanlar',
  },
  {
    id: 'skolyoz',
    label: 'Skolyoz',
    badge: 'Üç Boyutlu Yaklaşım',
    subtitle: 'Schroth Temelli Klinik Pilates & Asimetri Dengeleme',
    description:
      'Omurga eğriliklerinde rotasyonel solunum teknikleri ve asimetrik kas güçlendirme ile omurgayı üç boyutlu olarak hizalamayı hedefleyen uzman fizyoterapi programı.',
    duration: '55 Dakika · Birebir Uzman Takibi',
    frequency: 'Haftada 2 - 3 Seans',
    recommendedPlan: '16 Seanslık Postüral Hizalama & Takip',
    focusPoints: [
      'Üç boyutlu düzeltici nefes ve gövde uzatma',
      'Zayıf ve gergin kas gruplarının dengelenmesi',
      'Periyodik postür fotoğrafı ve açı takibi',
    ],
    idealFor: 'Adölesan ve yetişkin skolyoz, kifoz ve duruş asimetrisi bulunan danışanlar',
  },
  {
    id: 'sporcu-rehab',
    label: 'Sporcu Rehabilitasyonu',
    badge: 'Performans & Dönüş',
    subtitle: 'Kinetik Zincir Güçlendirme & Sakatlık Önleme',
    description:
      'Ön çapraz bağ, menisküs, omuz impingement veya ayak bileği burkulmaları sonrası spora güvenli dönüşü hızlandıran fonksiyonel reformer ve nöromusküler kontrol programı.',
    duration: '60 Dakika · Yüksek Odaklı',
    frequency: 'Haftada 3 Seans',
    recommendedPlan: '10 Seanslık Spora Dönüş Protokolü',
    focusPoints: [
      'Eklem propriyosepsiyonu ve denge reaksiyonu',
      'Eksantrik kas kontrolü ve patlayıcı güç temeli',
      'Biyomekanik hareket analizi ile tekrar sakatlık önleme',
    ],
    idealFor: 'Aktif sporcular, koşucular, fitness ve tenis tutkunları',
  },
];

const REVIEWS = [
  {
    name: 'Zeynep K.',
    tag: 'Bel Fıtığı & Klinik Pilates',
    text: 'Güneşli bölgesinde fizyoterapist eşliğinde gerçek anlamda ilgilenilen nadir yerlerden. 2 ayda sabah tutukluğum ve bel ağrım belirgin şekilde azaldı.',
  },
  {
    name: 'Murat A.',
    tag: 'Boyun Düzleşmesi',
    text: 'Koçman Caddesi üzerinde ulaşımı çok rahat. İlk değerlendirmede duruş analizim yapıldı, tamamen bana özel program çıkarıldı.',
  },
  {
    name: 'Elif D.',
    tag: 'Reformer Pilates',
    text: 'Stüdyo tertemiz, atmosferi çok sakin ve sıcak. Hocaların anatomi bilgisi insana güven veriyor. 219 yorumun neden 4.8 yıldız olduğunu ilk seansta anlıyorsunuz.',
  },
];

export default function Demo05({ lead }) {
  const [showAgencyBar, setShowAgencyBar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFocusId, setActiveFocusId] = useState(FOCUS_PROGRAMS[0].id);
  const [activeNav, setActiveNav] = useState('hero');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: 'Bel & Fıtık',
    preferredTime: 'Hafta İçi Akşam',
    note: '',
  });

  const businessName = lead?.name || 'SunFizyo Güneşlipark Pilates';
  const phoneDisplay = '0532 132 61 14';
  const waNumber = '905321326114';
  const addressText = 'Güneşli, Koçman Cd. 12 H, 34100 Bağcılar/İstanbul';

  const activeFocus =
    FOCUS_PROGRAMS.find((item) => item.id === activeFocusId) || FOCUS_PROGRAMS[0];

  const scrollToSection = (id) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openWhatsAppWithText = (text) => {
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const message = [
      `Merhaba ${businessName}, web siteniz üzerinden ön değerlendirme randevusu talep ediyorum.`,
      `• Ad Soyad: ${formData.name || 'Belirtilmedi'}`,
      `• Telefon: ${formData.phone || 'Belirtilmedi'}`,
      `• Odak Alanı: ${formData.goal}`,
      `• Tercih Edilen Zaman: ${formData.preferredTime}`,
      formData.note ? `• Not: ${formData.note}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    openWhatsAppWithText(message);
  };

  return (
    <div
      className="min-h-screen antialiased selection:bg-[#B45309] selection:text-[#F5EFE6]"
      style={{ backgroundColor: '#F5EFE6', color: '#292524' }}
    >
      {/* Dismissible Agency Demo Bar */}
      {showAgencyBar && (
        <div
          className="sticky top-0 z-50 border-b border-[#292524]/10 backdrop-blur-md"
          style={{ backgroundColor: 'rgba(41, 37, 36, 0.96)', color: '#F5EFE6' }}
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-medium">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#B45309] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                <Sparkles className="h-3 w-3" />
                Demo
              </span>
              <span>
                Özel Tasarım Demo: <strong className="font-semibold">{businessName}</strong> ·
                Anahtar Teslim: <strong className="text-[#FDE68A]">7.500 TL</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/905457880235?text=${encodeURIComponent(
                  `Merhaba, ${businessName} için hazırlanan 7.500 TL anahtar teslim web tasarım demosu hakkında bilgi almak istiyorum.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE6] px-3 py-1 text-xs font-semibold text-[#292524] transition hover:bg-[#FDE68A]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#B45309]" />
                0545 788 02 35
              </a>
              <button
                type="button"
                onClick={() => setShowAgencyBar(false)}
                aria-label="Demo çubuğunu kapat"
                className="rounded-full p-1 text-[#F5EFE6]/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Smooth Pill Navigation */}
      <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6" style={{ top: showAgencyBar ? '44px' : '0px' }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#292524]/10 bg-[#FFFBF5]/85 px-4 py-2.5 shadow-sm backdrop-blur-md">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B45309] text-[#F5EFE6]">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <span className="block text-sm font-bold tracking-tight text-[#292524]">
                SunFizyo
              </span>
              <span className="block text-[11px] font-medium text-[#78716C]">
                Güneşlipark Pilates
              </span>
            </div>
          </button>

          {/* Desktop Pill Links */}
          <nav className="hidden items-center gap-1 rounded-full bg-[#EBE2D5]/70 p-1 md:flex">
            {[
              { id: 'hero', label: 'Genel Bakış' },
              { id: 'selector', label: 'Odak Seçici' },
              { id: 'yaklasim', label: 'Metodoloji' },
              { id: 'yorumlar', label: '219+ Yorum' },
              { id: 'iletisim', label: 'Randevu' },
            ].map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? 'bg-[#292524] text-[#F5EFE6] shadow-sm'
                      : 'text-[#57534E] hover:text-[#292524]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden items-center gap-2 md:flex">
            <a
              href={`tel:+${waNumber}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#292524]/15 px-3.5 py-2 text-xs font-semibold text-[#292524] transition hover:border-[#B45309] hover:text-[#B45309]"
            >
              <Phone className="h-3.5 w-3.5" />
              {phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() =>
                openWhatsAppWithText(
                  `Merhaba ${businessName}, ön değerlendirme ve klinik pilates seansları hakkında bilgi almak istiyorum.`
                )
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-[#B45309] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#92400E]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Randevu
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#292524]/15 text-[#292524] md:hidden"
            aria-label="Menüyü aç"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Pill Dropdown */}
        {mobileMenuOpen && (
          <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-[#292524]/10 bg-[#FFFBF5] p-4 shadow-lg md:hidden">
            <div className="flex flex-col gap-1.5">
              {[
                { id: 'hero', label: 'Genel Bakış' },
                { id: 'selector', label: 'Vücut Odak & Fizyoterapi Seçici' },
                { id: 'yaklasim', label: 'Kinetik Wellness Yaklaşımı' },
                { id: 'yorumlar', label: 'Danışan Yorumları (4.8★)' },
                { id: 'iletisim', label: 'Randevu & Konum' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="flex items-center justify-between rounded-2xl px-4 py-2.5 text-left text-sm font-semibold text-[#292524] transition hover:bg-[#EBE2D5]"
                >
                  {item.label}
                  <ChevronRight className="h-4 w-4 text-[#B45309]" />
                </button>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2 pt-2 border-t border-[#292524]/10">
                <a
                  href={`tel:+${waNumber}`}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#292524]/20 py-2.5 text-xs font-semibold text-[#292524]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Ara
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openWhatsAppWithText(
                      `Merhaba ${businessName}, seanslar hakkında bilgi almak istiyorum.`
                    )
                  }
                  className="flex items-center justify-center gap-1.5 rounded-full bg-[#B45309] py-2.5 text-xs font-semibold text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Centered Oversized Typographic Hero */}
      <section id="hero" className="relative overflow-hidden px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
        {/* Subtle Warm Kinetic Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-12 -z-10 h-96 w-96 -translate-x-1/2 rounded-full opacity-35 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #D97706 0%, #F5EFE6 70%)',
          }}
        />

        <div className="mx-auto max-w-5xl text-center">
          {/* Trust Pill */}
          <div className="mb-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#B45309]/25 bg-[#FFFBF5] px-4 py-1.5 text-xs font-semibold text-[#292524] shadow-sm">
            <span className="inline-flex items-center gap-1 text-[#B45309]">
              <Star className="h-3.5 w-3.5 fill-[#B45309] text-[#B45309]" />
              4.8 Google Puanı
            </span>
            <span className="text-[#78716C]">·</span>
            <span>219+ Doğrulanmış Yorum</span>
            <span className="text-[#78716C]">·</span>
            <span className="inline-flex items-center gap-1 text-[#57534E]">
              <MapPin className="h-3.5 w-3.5 text-[#B45309]" />
              Güneşli, Bağcılar
            </span>
          </div>

          {/* Oversized Typographic Headline */}
          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-[#292524] sm:text-6xl lg:text-7xl lg:leading-[1.04]">
            Ağrısız Hareket,
            <span className="block text-[#B45309]">219+ Mutlu Danışan</span>
            ile Kanıtlanmış Denge.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#57534E] sm:text-lg">
            <strong>SunFizyo Güneşlipark Pilates</strong>’te fizyoterapist değerlendirmesi ile
            başlayan klinik reformer pilates, manuel terapi ve postür rehabilitasyonu ile
            omurganıza hak ettiği özeni gösterin.
          </p>

          {/* Hero CTAs */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => scrollToSection('selector')}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#292524] px-7 py-3.5 text-sm font-semibold text-[#F5EFE6] shadow-md transition-all duration-300 hover:bg-[#B45309] sm:w-auto"
            >
              Size Özel Programı Seçin
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() =>
                openWhatsAppWithText(
                  `Merhaba ${businessName}, ilk değerlendirme ve seans saatleri hakkında bilgi almak istiyorum.`
                )
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#292524]/20 bg-[#FFFBF5] px-7 py-3.5 text-sm font-semibold text-[#292524] transition hover:border-[#B45309] hover:text-[#B45309] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#B45309]" />
              Hızlı WhatsApp Randevu
            </button>
          </div>

          {/* Kinetic Stats Strip */}
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { value: '219+', label: 'Mutlu Danışan Yorumu', icon: Heart },
              { value: '4.8 ★', label: 'Google Memnuniyet Skoru', icon: Star },
              { value: '1:1', label: 'Fizyoterapist Eşliğinde', icon: ShieldCheck },
              { value: '50 dk', label: 'Odaklı Klinik Seans', icon: Clock },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-[#292524]/10 bg-[#FFFBF5]/80 p-4 text-center transition hover:-translate-y-0.5 hover:border-[#B45309]/40"
                >
                  <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#EBE2D5] text-[#B45309]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="text-2xl font-extrabold tracking-tight text-[#292524]">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#78716C]">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Body Focus / Fizyoterapi Selector */}
      <section id="selector" className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBE2D5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309]">
                <Layers className="h-3.5 w-3.5" />
                İnteraktif Program Seçici
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#292524] sm:text-4xl">
                Bedeninizin İhtiyacını Seçin,
                <span className="text-[#B45309]"> Size Özel Planı Görün</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#57534E]">
              Her danışanımızın omurga yapısı ve ağrı geçmişi farklıdır. Aşağıdan odak alanınızı
              seçerek önerilen seans planını inceleyin.
            </p>
          </div>

          {/* Selector Pills */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {FOCUS_PROGRAMS.map((program) => {
              const isSelected = program.id === activeFocusId;
              return (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => setActiveFocusId(program.id)}
                  className={`group flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#B45309] bg-[#292524] text-[#F5EFE6] shadow-lg'
                      : 'border-[#292524]/10 bg-[#FFFBF5] text-[#292524] hover:border-[#B45309]/50 hover:bg-[#EBE2D5]/50'
                  }`}
                >
                  <span
                    className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      isSelected
                        ? 'bg-[#B45309] text-white'
                        : 'bg-[#EBE2D5] text-[#78716C]'
                    }`}
                  >
                    {program.badge}
                  </span>
                  <span className="text-base font-bold sm:text-lg">{program.label}</span>
                  <span
                    className={`mt-1 text-xs ${
                      isSelected ? 'text-[#F5EFE6]/75' : 'text-[#78716C]'
                    }`}
                  >
                    Planı Görüntüle →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Program Detail Card */}
          <div className="mt-6 overflow-hidden rounded-3xl border border-[#292524]/10 bg-[#FFFBF5] shadow-sm">
            <div className="grid lg:grid-cols-12">
              <div className="p-6 sm:p-10 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F5EFE6] px-3 py-1 text-xs font-semibold text-[#B45309]">
                  <Zap className="h-3.5 w-3.5" />
                  {activeFocus.subtitle}
                </div>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#292524] sm:text-3xl">
                  {activeFocus.label} Odaklı Klinik Program
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
                  {activeFocus.description}
                </p>

                <div className="mt-6 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                    Program Kapsamındaki Çalışmalar
                  </div>
                  {activeFocus.focusPoints.map((point) => (
                    <div key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                      <span className="text-sm font-medium text-[#292524]">{point}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-[#F5EFE6] p-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                    Kimler İçin Uygun?
                  </span>
                  <p className="mt-1 text-sm text-[#292524]">{activeFocus.idealFor}</p>
                </div>
              </div>

              {/* Recommended Session Plan & Direct WhatsApp Booking */}
              <div className="flex flex-col justify-between bg-[#292524] p-6 text-[#F5EFE6] sm:p-10 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B45309] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    <Award className="h-3.5 w-3.5" />
                    Önerilen Seans Planı
                  </span>
                  <h4 className="mt-4 text-2xl font-extrabold text-white">
                    {activeFocus.recommendedPlan}
                  </h4>

                  <div className="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[#F5EFE6]/70">
                        <Clock className="h-4 w-4 text-[#FDE68A]" />
                        Seans Süresi
                      </span>
                      <span className="font-semibold text-white">{activeFocus.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[#F5EFE6]/70">
                        <Calendar className="h-4 w-4 text-[#FDE68A]" />
                        Önerilen Sıklık
                      </span>
                      <span className="font-semibold text-white">{activeFocus.frequency}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[#F5EFE6]/70">
                        <ShieldCheck className="h-4 w-4 text-[#FDE68A]" />
                        İlk Adım
                      </span>
                      <span className="font-semibold text-[#FDE68A]">
                        Postür & Fizyo Analizi
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      openWhatsAppWithText(
                        `Merhaba ${businessName}, "${activeFocus.label}" (${activeFocus.recommendedPlan}) programı için ön değerlendirme randevusu almak istiyorum.`
                      )
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B45309] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#D97706]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {activeFocus.label} İçin Randevu Al
                  </button>
                  <p className="text-center text-xs text-[#F5EFE6]/60">
                    WhatsApp üzerinden anında uzman fizyoterapist ekibimize bağlanın.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology / Warm Kinetic Wellness Section */}
      <section id="yaklasim" className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBE2D5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309]">
              Klinik Farkımız
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#292524] sm:text-4xl">
              Sadece Egzersiz Değil, Bilimsel Hareket Terapisi
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Kapsamlı Postür & Hareket Analizi',
                desc: 'İlk görüşmede omurga dizilimi, eklem hareket açıklığı ve kas dengesizlikleri fizyoterapistlerimiz tarafından detaylı incelenir.',
                icon: Activity,
              },
              {
                step: '02',
                title: 'Kişiye Özel Reformer & Klinik Protokol',
                desc: 'Herkese aynı hareketler değil; bel fıtığı, boyun düzleşmesi veya skolyoz durumunuza özel yay direnci ve açı ayarlamaları yapılır.',
                icon: Layers,
              },
              {
                step: '03',
                title: 'Sürdürülebilir Ağrısız Yaşam',
                desc: 'Düzenli takip ölçümleriyle gelişiminizi somut olarak görür, günlük yaşamda doğru duruş alışkanlığı kazanırsınız.',
                icon: ShieldCheck,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="group rounded-3xl border border-[#292524]/10 bg-[#FFFBF5] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B45309]/40 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EBE2D5] text-[#B45309] transition group-hover:bg-[#B45309] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-black text-[#292524]/15">{item.step}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#292524]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Google Reviews Section (4.8★ · 219 Yorum) */}
      <section id="yorumlar" className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#EBE2D5]/70 p-6 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBF5] px-3 py-1 text-xs font-bold text-[#B45309]">
                <Star className="h-3.5 w-3.5 fill-[#B45309]" />
                Google Haritalar · 4.8★ (219 Yorum)
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#292524]">
                219+ Mutlu Danışanımızın Deneyimi
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                openWhatsAppWithText(
                  `Merhaba ${businessName}, deneme seansı ve müsait saatler hakkında bilgi almak istiyorum.`
                )
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#292524] px-5 py-2.5 text-xs font-semibold text-[#F5EFE6] transition hover:bg-[#B45309]"
            >
              Siz de Aramıza Katılın
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <div
                key={review.name}
                className="flex flex-col justify-between rounded-2xl border border-[#292524]/10 bg-[#FFFBF5] p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#B45309]">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-[#B45309]" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#292524]">“{review.text}”</p>
                </div>
                <div className="mt-5 border-t border-[#292524]/10 pt-3">
                  <div className="text-sm font-bold text-[#292524]">{review.name}</div>
                  <div className="text-xs font-medium text-[#78716C]">{review.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & WhatsApp Appointment Form */}
      <section id="iletisim" className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
          {/* Left: Location & Direct Contact */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#292524] p-8 text-[#F5EFE6] lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B45309] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                İletişim & Konum
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-white">
                {businessName}
              </h2>
              <p className="mt-2 text-sm text-[#F5EFE6]/75">
                Güneşlipark çevresinde kolay ulaşım, ferah stüdyo ve uzman fizyoterapist kadrosuyla
                hizmetinizdeyiz.
              </p>

              <div className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FDE68A]" />
                  <div>
                    <div className="font-semibold text-white">Adres</div>
                    <div className="mt-0.5 text-[#F5EFE6]/80">{addressText}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FDE68A]" />
                  <div>
                    <div className="font-semibold text-white">Telefon & WhatsApp</div>
                    <a
                      href={`tel:+${waNumber}`}
                      className="mt-0.5 block font-semibold text-[#FDE68A] hover:underline"
                    >
                      {phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Star className="mt-0.5 h-5 w-5 shrink-0 fill-[#FDE68A] text-[#FDE68A]" />
                  <div>
                    <div className="font-semibold text-white">Google Değerlendirmesi</div>
                    <div className="mt-0.5 text-[#F5EFE6]/80">
                      4.8 Yıldız · 219 Doğrulanmış Danışan Yorumu
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(
                  `${businessName} ${addressText}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                <MapPin className="h-4 w-4 text-[#FDE68A]" />
                Google Haritalar’da Yol Tarifi Al
              </a>
            </div>
          </div>

          {/* Right: Working WhatsApp Booking Form */}
          <div className="rounded-3xl border border-[#292524]/10 bg-[#FFFBF5] p-8 shadow-sm lg:col-span-7">
            <h3 className="text-2xl font-extrabold text-[#292524]">
              Ön Değerlendirme Randevusu Oluşturun
            </h3>
            <p className="mt-1.5 text-sm text-[#57534E]">
              Formu doldurun, bilgileriniz doğrudan WhatsApp hattımıza ({phoneDisplay}) hazır
              mesaj olarak aktarılsın.
            </p>

            <form onSubmit={handleBookingSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57534E]">
                    Adınız Soyadınız
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Örn: Ayşe Yılmaz"
                    className="w-full rounded-2xl border border-[#292524]/15 bg-[#F5EFE6]/60 px-4 py-3 text-sm text-[#292524] outline-none transition focus:border-[#B45309] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57534E]">
                    Telefon Numaranız
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="05XX XXX XX XX"
                    className="w-full rounded-2xl border border-[#292524]/15 bg-[#F5EFE6]/60 px-4 py-3 text-sm text-[#292524] outline-none transition focus:border-[#B45309] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57534E]">
                    Odak Alanınız
                  </label>
                  <select
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    className="w-full rounded-2xl border border-[#292524]/15 bg-[#F5EFE6]/60 px-4 py-3 text-sm text-[#292524] outline-none transition focus:border-[#B45309] focus:bg-white"
                  >
                    {FOCUS_PROGRAMS.map((p) => (
                      <option key={p.id} value={p.label}>
                        {p.label}
                      </option>
                    ))}
                    <option value="Genel Reformer Pilates">Genel Reformer Pilates</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57534E]">
                    Tercih Edilen Zaman
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredTime: e.target.value })
                    }
                    className="w-full rounded-2xl border border-[#292524]/15 bg-[#F5EFE6]/60 px-4 py-3 text-sm text-[#292524] outline-none transition focus:border-[#B45309] focus:bg-white"
                  >
                    <option value="Hafta İçi Sabah">Hafta İçi Sabah</option>
                    <option value="Hafta İçi Öğlen">Hafta İçi Öğlen</option>
                    <option value="Hafta İçi Akşam">Hafta İçi Akşam</option>
                    <option value="Cumartesi">Cumartesi</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57534E]">
                  Şikayet veya Hedefiniz (Opsiyonel)
                </label>
                <textarea
                  rows={3}
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  placeholder="Bel ağrısı, duruş bozukluğu veya reformer pilates hedefinizden kısaca bahsedebilirsiniz..."
                  className="w-full rounded-2xl border border-[#292524]/15 bg-[#F5EFE6]/60 px-4 py-3 text-sm text-[#292524] outline-none transition focus:border-[#B45309] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B45309] px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#92400E]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp ile Randevu Talebi Gönder
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#292524]/10 px-4 py-8 text-center text-xs text-[#78716C]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {businessName} · {addressText}
          </span>
          <a
            href={`tel:+${waNumber}`}
            className="font-semibold text-[#292524] hover:text-[#B45309]"
          >
            {phoneDisplay}
          </a>
        </div>
      </footer>
    </div>
  );
}
