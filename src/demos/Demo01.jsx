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
  Zap,
} from 'lucide-react';

const TRIAGE_MODES = {
  acil: {
    id: 'acil',
    label: 'Acil Durum',
    badge: '7/24 Anında Müdahale',
    accent: 'bg-[#C2410C] text-white',
    borderAccent: 'border-[#C2410C]/30',
    headline: 'Nöbetçi hekimimiz şu an müdahaleye hazır.',
    description:
      'Travma, zehirlenme, solunum güçlüğü veya ani halsizlik durumlarında vakit kaybetmeden yola çıkın. Kliniğimize gelmeden önce ekibimize haber verin, acil odasını hazırlayalım.',
    responseTime: 'Ortalama 4 dk içinde ön hazırlık',
    checklist: [
      'Dostunuzu sarsmadan, düz bir zemin veya taşıma kutusu ile getirin.',
      'Varsa yuttuğu madde, ilaç kutusu veya son tahlil görselini yanınıza alın.',
      'Bilinci kapalıysa ağız içini kontrol edin, su veya mama vermeyin.',
    ],
    waTemplate:
      'Merhaba, Biyopati Veteriner Kliniği 7/24 ACİL hattından yazıyorum. Evcil dostum için acil durum bildirimi yapmak istiyorum. Yola çıkmak üzereyiz.',
    ctaLabel: 'Acil WhatsApp Hattına Bağlan',
  },
  rutin: {
    id: 'rutin',
    label: 'Rutin Kontrol',
    badge: 'Detaylı Muayene & Tanı',
    accent: 'bg-[#064E3B] text-white',
    borderAccent: 'border-[#064E3B]/25',
    headline: 'Koruyucu hekimlik ile uzun ve sağlıklı bir ömür.',
    description:
      'Genel fiziksel muayene, hemogram/biyokimya kan tahlilleri, dijital röntgen ve ultrason kontrolleri için randevunuzu kolayca oluşturun.',
    responseTime: 'Aynı gün esnek randevu aralığı',
    checklist: [
      'Kan tahlili planlanıyorsa randevudan 8 saat önce mamayı kesmeniz önerilir.',
      'Varsa önceki klinik raporları veya kullandığı takviyeleri not edin.',
      'Kediniz için stresten uzak taşıma kutusu ve tanıdık bir örtü getirin.',
    ],
    waTemplate:
      'Merhaba, Biyopati Veteriner Kliniği. Evcil dostum için rutin kontrol ve genel muayene randevusu almak istiyorum.',
    ctaLabel: 'Muayene Randevusu Oluştur',
  },
  asi: {
    id: 'asi',
    label: 'Aşı Takibi',
    badge: 'Dijital Aşı Takvimi',
    accent: 'bg-[#064E3B] text-white',
    borderAccent: 'border-[#064E3B]/25',
    headline: 'Yavru ve yetişkin dostlarınız için eksiksiz bağışıklık.',
    description:
      'Karma, kuduz, lösemi ve iç-dış parazit uygulamalarınızı düzenli takip ediyoruz. Mikroçip ve pasaport işlemlerinizi aynı seansta tamamlıyoruz.',
    responseTime: '15 dk içinde hızlı işlem',
    checklist: [
      'Dostunuzun mevcut aşı karnesini veya pasaportunu yanınızda getirin.',
      'Son 48 saat içinde ateş, ishal veya iştahsızlık olup olmadığını belirtin.',
      'İlk kez aşı yapılacaksa iç parazit uygulaması için tarih planlayalım.',
    ],
    waTemplate:
      'Merhaba, Biyopati Veteriner Kliniği. Evcil dostumun aşı takibi ve parazit uygulaması için randevu almak istiyorum.',
    ctaLabel: 'Aşı Takvimi Randevusu Al',
  },
};

const SERVICES = [
  {
    code: '01',
    title: '7/24 Acil & Yoğun Bakım',
    tag: 'Kesintisiz Nöbet',
    desc: 'Gece yarısı veya resmi tatil fark etmeksizin; oksijen kabini, monitörize yoğun bakım ünitesi ve nöbetçi cerrahi ekibi ile anında müdahale.',
    icon: Zap,
  },
  {
    code: '02',
    title: 'Yumuşak Doku & Ortopedik Cerrahi',
    tag: 'Steril Ameliyathane',
    desc: 'Gaz anestezisi (izofuran) altında güvenli kısırlaştırma, kırık fiksasyonu ve tümör operasyonları; anestezi öncesi tam kan paneli ile.',
    icon: Activity,
  },
  {
    code: '03',
    title: 'Dijital Röntgen & Renkli Doppler USG',
    tag: 'Hızlı Görüntüleme',
    desc: 'Klinik içi yüksek çözünürlüklü röntgen ve ultrason cihazlarımızla dakikalar içinde kesin tanı, gebelik takibi ve organ taraması.',
    icon: Layers,
  },
  {
    code: '04',
    title: 'Biyokimya & Hemogram Laboratuvarı',
    tag: '12 Dakikada Sonuç',
    desc: 'Dış laboratuvar beklemeden kendi bünyemizde böbrek, karaciğer, elektrolit ve tam kan sayımı analizleri.',
    icon: ShieldCheck,
  },
  {
    code: '05',
    title: 'Koruyucu Hekimlik & Aşı Programı',
    tag: 'Bağışıklık Takibi',
    desc: 'Kedi ve köpekler için kişiye özel aşı takvimi, mikroçip kimliklendirme, yurtdışı çıkış titrasyon testleri ve parazit koruması.',
    icon: Heart,
  },
  {
    code: '06',
    title: 'Diş Sağlığı & Ağız Bakımı',
    tag: 'Ultrasonik Detartraj',
    desc: 'Ağız kokusu, diş taşı temizliği, periodontal hastalık tedavisi ve ağrısız diş çekimi işlemleri.',
    icon: Sparkles,
  },
];

const REVIEWS = [
  {
    author: 'Elif K.',
    pet: 'Tekir Kedi — Pamuk',
    rating: 5,
    date: '2 hafta önce',
    text: 'Gece saat 02:30’da kedimizin yüksekten düşmesi üzerine panikle aradık. Telefonu hemen açtılar, biz gidene kadar röntgen ve acil odasını hazırlamışlardı. Şu an sağlığına kavuştu, minnettarız.',
  },
  {
    author: 'Murat D.',
    pet: 'Golden Retriever — Ares',
    rating: 5,
    date: '1 ay önce',
    text: 'Güneşli ve Bağcılar çevresinde gerçekten güvenebileceğiniz, ticari kaygıdan uzak, her aşamayı şeffaf şekilde anlatan harika bir klinik. Kan tahlili sonuçlarını 15 dakikada aldık.',
  },
  {
    author: 'Selin Y.',
    pet: 'Scottish Fold — Mochi',
    rating: 5,
    date: '3 hafta önce',
    text: 'Kısırlaştırma operasyonu için çok endişeliydim ama gaz anestezisi ve öncesi yapılan detaylı muayene içimi rahatlattı. Operasyon sonrası ilgi ve WhatsApp üzerinden takip mükemmeldi.',
  },
];

export default function Demo01({ lead }) {
  const businessName =
    lead?.name || 'GÜNEŞLİ 7/24 ACİL VETERİNER BİYOPATİ VETERİNER KLİNİĞİ';
  const shortBrand = 'Biyopati Veteriner';
  const phoneDisplay = '0544 245 50 94';
  const phoneWa = '905442455094';
  const address = 'Güneşli, Üsküp Cd No:137, 34212 Bağcılar/İstanbul';

  const [showAgencyBar, setShowAgencyBar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTriage, setActiveTriage] = useState('acil');
  const [petType, setPetType] = useState('Kedi');
  const [ownerName, setOwnerName] = useState('');
  const [petSymptom, setPetSymptom] = useState('');
  const [selectedService, setSelectedService] = useState('7/24 Acil Muayene');

  const currentTriage = TRIAGE_MODES[activeTriage];

  const handleTriageWhatsApp = () => {
    const msg = `${currentTriage.waTemplate} (Dostumuz: ${petType})`;
    window.open(
      `https://wa.me/${phoneWa}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const cleanName = ownerName.trim() || 'Belirtilmedi';
    const cleanNote = petSymptom.trim() || 'Genel bilgi / randevu talebi';
    const text = `Merhaba Biyopati Veteriner Kliniği,\n• İsim: ${cleanName}\n• Dostumuz: ${petType}\n• Talep: ${selectedService}\n• Not: ${cleanNote}\nUygunluk durumu hakkında bilgi alabilir miyim?`;
    window.open(
      `https://wa.me/${phoneWa}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1A2421] selection:bg-[#064E3B] selection:text-[#FBF9F5] antialiased">
      {/* Dismissible Agency Demo Bar */}
      {showAgencyBar && (
        <div className="sticky top-0 z-50 border-b border-[#064E3B]/15 bg-[#064E3B] text-[#FBF9F5] shadow-sm">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
            <div className="flex items-center gap-2 font-medium tracking-wide">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#F59E0B]" />
              <span>
                Özel Tasarım Demo: <strong className="font-semibold">Biyopati Veteriner Kliniği</strong> · Anahtar Teslim:{' '}
                <strong className="font-semibold text-[#FDE68A]">7.500 TL</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/905457880235?text=${encodeURIComponent(
                  `Merhaba, ${businessName} için hazırlanan 7.500 TL anahtar teslim web sitesi demosu hakkında bilgi almak istiyorum.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF9F5] px-3 py-1 text-[11px] font-semibold text-[#064E3B] transition hover:bg-[#FDE68A]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>0545 788 02 35</span>
              </a>
              <button
                type="button"
                onClick={() => setShowAgencyBar(false)}
                aria-label="Demo bilgi çubuğunu kapat"
                className="rounded-full p-1 text-[#FBF9F5]/80 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Editorial Navigation */}
      <header className="border-b border-[#064E3B]/10 bg-[#FBF9F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#064E3B] text-[#FBF9F5] shadow-sm transition-transform group-hover:scale-105">
              <Heart className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display-serif text-lg font-bold tracking-tight text-[#064E3B] sm:text-xl">
                {shortBrand}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#C2410C]">
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#C2410C]" />
                Güneşli · 7/24 Acil Klinik
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#1A2421]/80 md:flex">
            <a href="#hizmetler" className="transition hover:text-[#064E3B]">
              Bölümlerimiz
            </a>
            <a href="#yorumlar" className="transition hover:text-[#064E3B]">
              Hasta Yorumları
            </a>
            <a href="#randevu" className="transition hover:text-[#064E3B]">
              Randevu & Konum
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={`tel:${phoneWa}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#C2410C]/30 bg-[#C2410C]/10 px-4 py-2 text-sm font-semibold text-[#C2410C] transition hover:bg-[#C2410C] hover:text-white"
            >
              <Phone className="h-4 w-4" />
              <span>{phoneDisplay}</span>
            </a>
            <a
              href="#randevu"
              className="inline-flex items-center gap-2 rounded-full bg-[#064E3B] px-5 py-2.5 text-sm font-semibold text-[#FBF9F5] shadow-sm transition hover:bg-[#04392B]"
            >
              <Calendar className="h-4 w-4" />
              <span>Hızlı Randevu</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menüyü aç"
            className="rounded-xl border border-[#064E3B]/15 p-2 text-[#064E3B] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-[#064E3B]/10 bg-[#FBF9F5] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a
                href="#hizmetler"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#064E3B]/5"
              >
                Bölümlerimiz
              </a>
              <a
                href="#yorumlar"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#064E3B]/5"
              >
                Hasta Yorumları (4.9★)
              </a>
              <a
                href="#randevu"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#064E3B]/5"
              >
                Randevu & Konum
              </a>
              <a
                href={`tel:${phoneWa}`}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-4 py-3 font-semibold text-white"
              >
                <Phone className="h-4 w-4" />
                <span>7/24 Acil Ara: {phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Asymmetric Split-Screen Hero */}
      <section id="top" className="relative overflow-hidden border-b border-[#064E3B]/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-20">
          {/* Left Editorial Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#064E3B]/15 bg-white px-4 py-1.5 text-xs font-medium text-[#064E3B] shadow-sm">
              <span className="inline-flex items-center gap-1 font-semibold text-[#C2410C]">
                <Clock className="h-3.5 w-3.5" />
                7/24 Nöbetçi Hekim
              </span>
              <span className="text-[#064E3B]/30">•</span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
                <strong>4.9</strong> (68 Google Yorumu)
              </span>
              <span className="text-[#064E3B]/30">•</span>
              <span>Güneşli, Bağcılar</span>
            </div>

            <h1 className="font-display-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#064E3B] sm:text-5xl lg:text-[3.5rem]">
              Dostunuzun sağlığı için{' '}
              <span className="italic text-[#C2410C]">gece gündüz</span> şefkatli ve bilimsel tıp.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#1A2421]/75 sm:text-lg">
              <strong>Biyopati Veteriner Kliniği</strong> olarak Güneşli Üsküp Caddesi’nde; 7/24 acil müdahale,
              klinik içi hızlı laboratuvar, dijital röntgen ve gaz anestezili cerrahi olanaklarıyla
              can dostlarınızın yanındayız.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${phoneWa}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C2410C] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#C2410C]/20 transition hover:-translate-y-0.5 hover:bg-[#9A3412]"
              >
                <Phone className="h-4 w-4" />
                <span>Acil Durum: {phoneDisplay}</span>
              </a>
              <a
                href={`https://wa.me/${phoneWa}?text=${encodeURIComponent(
                  'Merhaba Biyopati Veteriner Kliniği, bilgi ve randevu almak istiyorum.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#064E3B] transition hover:border-[#064E3B] hover:bg-[#064E3B]/5"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp ile Yazın</span>
              </a>
            </div>

            {/* Trust Metrics Strip */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#064E3B]/10 pt-7 sm:gap-8">
              <div>
                <div className="font-display-serif text-2xl font-bold text-[#064E3B] sm:text-3xl">
                  7/24
                </div>
                <div className="mt-1 text-xs font-medium text-[#1A2421]/70">
                  Kesintisiz Acil & Yoğun Bakım
                </div>
              </div>
              <div>
                <div className="font-display-serif text-2xl font-bold text-[#064E3B] sm:text-3xl">
                  12 dk
                </div>
                <div className="mt-1 text-xs font-medium text-[#1A2421]/70">
                  Klinik İçi Kan & Tanı Sonucu
                </div>
              </div>
              <div>
                <div className="font-display-serif text-2xl font-bold text-[#C2410C] sm:text-3xl">
                  4.9 ★
                </div>
                <div className="mt-1 text-xs font-medium text-[#1A2421]/70">
                  68 Gerçek Hasta Yakını Yorumu
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Column: Live 24/7 Emergency Triage Selector (5 cols) */}
          <div className="lg:col-span-5">
            <div
              className={`rounded-3xl border-2 bg-white p-6 shadow-xl shadow-[#064E3B]/5 transition-colors sm:p-7 ${currentTriage.borderAccent}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#064E3B]/70">
                  Canlı Ön Değerlendirme
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${currentTriage.accent}`}
                >
                  <Activity className="h-3 w-3" />
                  {currentTriage.badge}
                </span>
              </div>

              {/* Triage Mode Tabs */}
              <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-2xl bg-[#FBF9F5] p-1.5 border border-[#064E3B]/10">
                {Object.values(TRIAGE_MODES).map((mode) => {
                  const isActive = activeTriage === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveTriage(mode.id)}
                      className={`rounded-xl px-2.5 py-2 text-xs font-semibold transition-all ${
                        isActive
                          ? mode.id === 'acil'
                            ? 'bg-[#C2410C] text-white shadow-sm'
                            : 'bg-[#064E3B] text-white shadow-sm'
                          : 'text-[#1A2421]/70 hover:text-[#064E3B]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              {/* Pet Selector Pill */}
              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FBF9F5] px-3.5 py-2 border border-[#064E3B]/10">
                <span className="text-xs font-medium text-[#1A2421]/70">Dostunuzun Türü:</span>
                <div className="flex gap-1.5">
                  {['Kedi', 'Köpek', 'Diğer'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPetType(type)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        petType === type
                          ? 'bg-[#064E3B] text-white'
                          : 'bg-white text-[#1A2421]/70 hover:bg-[#064E3B]/10'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Content */}
              <div className="mt-5">
                <h2 className="font-display-serif text-xl font-bold text-[#064E3B]">
                  {currentTriage.headline}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#1A2421]/75">
                  {currentTriage.description}
                </p>
              </div>

              {/* Dynamic Prep Checklist */}
              <div className="mt-5 rounded-2xl bg-[#FBF9F5] p-4 border border-[#064E3B]/10">
                <div className="mb-2.5 flex items-center justify-between text-xs font-semibold text-[#064E3B]">
                  <span>Gelmeden Önce Hazırlık Listesi</span>
                  <span className="text-[#C2410C]">{currentTriage.responseTime}</span>
                </div>
                <ul className="space-y-2">
                  {currentTriage.checklist.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-[#1A2421]/80">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          activeTriage === 'acil' ? 'text-[#C2410C]' : 'text-[#064E3B]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dynamic WhatsApp Action */}
              <button
                type="button"
                onClick={handleTriageWhatsApp}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95 ${
                  activeTriage === 'acil' ? 'bg-[#C2410C]' : 'bg-[#064E3B]'
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>{currentTriage.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Departments / Services */}
      <section id="hizmetler" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C2410C]">
                Klinik Altyapımız
              </span>
              <h2 className="font-display-serif mt-2 text-3xl font-bold text-[#064E3B] sm:text-4xl">
                Tek çatı altında tam donanımlı tanı ve tedavi.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#1A2421]/75">
              Acil müdahaleden ileri cerrahiye kadar tüm süreçler, bekleme süresi olmadan kendi bünyemizdeki
              modern cihazlarla yürütülür.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.code}
                  className="group relative flex flex-col justify-between rounded-3xl border border-[#064E3B]/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#064E3B]/30 hover:shadow-lg hover:shadow-[#064E3B]/5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display-serif text-sm font-bold text-[#C2410C]">
                        {service.code}
                      </span>
                      <span className="rounded-full bg-[#FBF9F5] px-3 py-1 text-[11px] font-semibold text-[#064E3B] border border-[#064E3B]/10">
                        {service.tag}
                      </span>
                    </div>
                    <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#064E3B]/8 text-[#064E3B] transition group-hover:bg-[#064E3B] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display-serif mt-5 text-xl font-bold text-[#064E3B]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#1A2421]/75">
                      {service.desc}
                    </p>
                  </div>

                  <a
                    href={`https://wa.me/${phoneWa}?text=${encodeURIComponent(
                      `Merhaba, ${service.title} hizmeti hakkında bilgi ve randevu almak istiyorum.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B] transition group-hover:text-[#C2410C]"
                  >
                    <span>Detaylı Bilgi Al</span>
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Google Reviews Showcase (4.9★ · 68 Yorum) */}
      <section id="yorumlar" className="border-y border-[#064E3B]/10 bg-[#064E3B] py-16 text-[#FBF9F5] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#FDE68A]">
                <Award className="h-4 w-4" />
                <span>Google Haritalar Onaylı Hasta Deneyimleri</span>
              </div>
              <h2 className="font-display-serif mt-4 text-3xl font-bold sm:text-4xl">
                68 aile dostumuzun güveniyle{' '}
                <span className="italic text-[#FDE68A]">4.9 / 5.0</span> memnuniyet.
              </h2>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-5 py-3">
              <div className="flex items-center gap-1 text-[#FBBF24]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <div className="text-sm font-semibold">
                4.9★ <span className="font-normal text-white/75">(68 yorum)</span>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#FBBF24]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-white/60">{review.date}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/90">
                    “{review.text}”
                  </p>
                </div>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="font-semibold text-white">{review.author}</div>
                  <div className="text-xs text-[#FDE68A]/90">{review.pet}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Form & Location Section */}
      <section id="randevu" className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Clinic Info & Address (5 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#064E3B]/15 bg-white p-8 lg:col-span-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C2410C]">
                Ulaşım & İletişim
              </span>
              <h2 className="font-display-serif mt-2 text-2xl font-bold text-[#064E3B] sm:text-3xl">
                Güneşli’nin merkezinde, her an ulaşılabilir.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1A2421]/75">
                Acil durumlarda vakit kaybetmeden doğrudan gelebilir veya yoldayken telefonla nöbetçi
                hekimimize bilgi verebilirsiniz.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#064E3B]/10 text-[#064E3B]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#064E3B]">
                      Klinik Adresi
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[#1A2421]">{address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C2410C]/10 text-[#C2410C]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                      7/24 Acil & Randevu Hattı
                    </div>
                    <a
                      href={`tel:${phoneWa}`}
                      className="mt-0.5 block text-base font-bold text-[#1A2421] hover:text-[#C2410C]"
                    >
                      {phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#064E3B]/10 text-[#064E3B]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#064E3B]">
                      Çalışma Saatleri
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[#1A2421]">
                      Pazartesi – Pazar: 7 Gün 24 Saat Açık
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-2xl border border-[#064E3B]/20 bg-[#FBF9F5] px-5 py-3 text-sm font-semibold text-[#064E3B] transition hover:bg-[#064E3B] hover:text-white"
            >
              <MapPin className="h-4 w-4" />
              <span>Google Haritalar’da Yol Tarifi Al</span>
            </a>
          </div>

          {/* Interactive WhatsApp Appointment Form (7 cols) */}
          <div className="rounded-3xl border border-[#064E3B]/15 bg-white p-8 shadow-sm lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064E3B]">
              Hızlı WhatsApp Randevu Formu
            </span>
            <h3 className="font-display-serif mt-2 text-2xl font-bold text-[#064E3B]">
              Bilgilerinizi seçin, tek tıkla hekimimize iletin.
            </h3>

            <form onSubmit={handleBookingSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#1A2421]/80">
                    Adınız Soyadınız
                  </label>
                  <input
                    type="text"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Örn: Ahmet Yılmaz"
                    className="w-full rounded-xl border border-[#064E3B]/20 bg-[#FBF9F5] px-4 py-3 text-sm text-[#1A2421] outline-none transition focus:border-[#064E3B]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#1A2421]/80">
                    Hizmet / Bölüm Seçimi
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full rounded-xl border border-[#064E3B]/20 bg-[#FBF9F5] px-4 py-3 text-sm text-[#1A2421] outline-none transition focus:border-[#064E3B]"
                  >
                    <option value="7/24 Acil Muayene">7/24 Acil Muayene</option>
                    <option value="Genel Sağlık Kontrolü">Genel Sağlık Kontrolü</option>
                    <option value="Aşı & Parazit Takibi">Aşı & Parazit Takibi</option>
                    <option value="Kısırlaştırma / Cerrahi">Kısırlaştırma / Cerrahi</option>
                    <option value="Röntgen / Ultrason / Kan Tahlili">Röntgen / Ultrason / Kan Tahlili</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1A2421]/80">
                  Kısa Not veya Şikayet (Opsiyonel)
                </label>
                <textarea
                  rows={3}
                  value={petSymptom}
                  onChange={(e) => setPetSymptom(e.target.value)}
                  placeholder="Dostunuzun yaşı, ırkı veya gözlemlediğiniz durumu kısaca yazabilirsiniz..."
                  className="w-full rounded-xl border border-[#064E3B]/20 bg-[#FBF9F5] px-4 py-3 text-sm text-[#1A2421] outline-none transition focus:border-[#064E3B]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#064E3B] px-6 py-4 text-sm font-semibold text-[#FBF9F5] shadow-md transition hover:bg-[#04392B]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Üzerinden Randevu Gönder</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#064E3B]/10 bg-[#FBF9F5] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-[#1A2421]/65 sm:flex-row sm:px-6 lg:px-8">
          <div>
            © {new Date().getFullYear()} <strong>{businessName}</strong>. Tüm hakları saklıdır.
          </div>
          <div className="flex items-center gap-4">
            <span>{address}</span>
            <span>·</span>
            <a href={`tel:${phoneWa}`} className="font-semibold text-[#064E3B] hover:underline">
              {phoneDisplay}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
