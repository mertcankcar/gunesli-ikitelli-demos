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
  Scissors,
  Layers,
  Zap,
  Info,
} from 'lucide-react';

const BIZ = {
  name: 'ZEYN güzellik salonu',
  shortName: 'ZEYN',
  phoneDisplay: '0545 183 02 02',
  phoneWa: '905451830202',
  phoneTel: '+905451830202',
  address: 'Güneşli, Kirazlı Cd. no:35/A, 34204 Bağcılar/İstanbul',
  district: 'Güneşli · Bağcılar',
  rating: '4.9',
  reviewCount: '419',
  agencyPhoneDisplay: '0545 788 02 35',
  agencyWa: '905457880235',
};

const CATEGORIES = [
  { id: 'Tümü', label: 'Tüm Uygulamalar', icon: Sparkles },
  { id: 'Cilt Bakımı', label: 'Cilt Bakımı', icon: Heart },
  { id: 'Lazer Epilasyon', label: 'Lazer Epilasyon', icon: Zap },
  { id: 'Bölgesel İncelme', label: 'Bölgesel İncelme', icon: Layers },
  { id: 'Kaş & Kirpik', label: 'Kaş & Kirpik', icon: Scissors },
];

const SERVICES = [
  {
    id: 'hydrafacial',
    code: '01',
    category: 'Cilt Bakımı',
    title: 'Medikal Hydrafacial & Derin Arındırma',
    duration: '60 Dakika',
    tagline: 'Gözenek temizliği, hyaluronik nem yüklemesi ve LED ışık terapisi.',
    benefits: [
      'Siyah nokta ve sebum birikiminde ilk seansta gözle görülür arınma',
      'Cilt bariyerini yormayan vakumlu vortex teknolojisi',
      'Özel serum kokteylleri ile anında cam cilt ışıltısı',
    ],
    prepInfo:
      'Seans öncesi son 48 saatte asit içerikli peeling veya retinol ürünleri kullanılmaması önerilir. Randevuya makyajsız gelmeniz işlem süresini verimli kılar.',
  },
  {
    id: 'kolajen-bakim',
    code: '02',
    category: 'Cilt Bakımı',
    title: 'Anti-Aging Kolajen & Vitamin C Protokolü',
    duration: '50 Dakika',
    tagline: 'Elastikiyet kaybına karşı yoğun peptit ve lifting masajı.',
    benefits: [
      'İnce çizgi görünümünü yumuşatan aktif kolajen maskesi',
      'Lenfatik drenaj yüz masajı ile ödem ve yorgunluk izlerinin giderilmesi',
      'Güneş ve akne lekelerinde ton eşitleyici aydınlatıcı bakım',
    ],
    prepInfo:
      'İşlem sonrası ilk 12 saat cilde su ve yoğun makyaj temas ettirilmemesi, ertesi gün yüksek faktörlü güneş koruyucu kullanılması tavsiye edilir.',
  },
  {
    id: 'buz-lazer',
    code: '03',
    category: 'Lazer Epilasyon',
    title: '4 Mevsim Buz Başlıklı Diode Lazer',
    duration: '30 – 60 Dakika',
    tagline: 'Soğutma başlıklı, acısız ve tüm cilt tiplerine uyumlu kalıcı pürüzsüzlük.',
    benefits: [
      '-5°C safir soğutma başlığı sayesinde konforlu ve hızlı uygulama',
      'İnce ve kalın kıl köklerine aynı anda etki eden hibrit dalga boyu',
      'Kişiye özel tek kullanımlık hijyenik başlık koruyucuları',
    ],
    prepInfo:
      'Seansınızdan 1 gün önce uygulama bölgesinin jilet veya tüy dökücü ile kısaltılması gerekir. Ağda, cımbız veya epilatör son 3 haftada kullanılmamış olmalıdır.',
  },
  {
    id: 'yuz-lazer',
    code: '04',
    category: 'Lazer Epilasyon',
    title: 'Hassas Bölge & Yüz Epilasyon Protokolü',
    duration: '20 Dakika',
    tagline: 'Cilt hassasiyetine göre kalibre edilen düşük enerji yoğunluklu atışlar.',
    benefits: [
      'Kızarıklık ve tahriş riskini minimize eden özel başlık ayarı',
      'Batık oluşumunu önleyen düzenli folikül taraması',
      'Seans sonrası yatıştırıcı panthenol ve aloe vera desteği',
    ],
    prepInfo:
      'Uygulama günü bölgeye parfüm, alkol bazlı tonik veya kapatıcı sürülmemelidir. İşlem sonrası 24 saat yüksek faktörlü güneş koruyucu kullanılmalıdır.',
  },
  {
    id: 'g5-masaj',
    code: '05',
    category: 'Bölgesel İncelme',
    title: 'G5 Selülit & Sıkılaşma Terapisi',
    duration: '40 Dakika',
    tagline: 'Yüksek frekanslı titreşim ile kan dolaşımını hızlandıran şekillendirme.',
    benefits: [
      'Portakal kabuğu görünümünde düzenli seansta belirgin azalma',
      'Bölgesel ödemin atılması ve kas dokusunun rahatlatılması',
      'Özel termal yağlar ile metabolik aktivitenin desteklenmesi',
    ],
    prepInfo:
      'Seans öncesi bol su tüketimi lenf dolaşımını hızlandırır. İşlemden 1 saat önce ağır yemek yenmemesi konforunuzu artırır.',
  },
  {
    id: 'ems-pasif',
    code: '06',
    category: 'Bölgesel İncelme',
    title: 'EMS Kas Stimülasyonu & Lenf Drenaj',
    duration: '45 Dakika',
    tagline: 'Yorucu efor harcamadan karın, basen ve bacak hattında sıkılaşma.',
    benefits: [
      'Tek seansta binlerce kas kasılmasına eşdeğer derin tonus artışı',
      'Lenf drenaj basınç terapisi ile toksin ve ödem atımı',
      'Kişisel vücut analizine göre belirlenen kür programları',
    ],
    prepInfo:
      'Rahat pamuklu kıyafetlerle gelinmesi ve metal aksesuarların işlem öncesi çıkarılması gerekir. Günlük 2 litre su tüketimi sonucu hızlandırır.',
  },
  {
    id: 'kas-laminasyon',
    code: '07',
    category: 'Kaş & Kirpik',
    title: 'Doğal Kaş Laminasyonu & Tasarım',
    duration: '45 Dakika',
    tagline: 'Yüz oranınıza göre altın oran kaş şekillendirme ve keratin sabitleme.',
    benefits: [
      'Boşlukları dolduran daha dolgun, yukarı taranmış doğal görünüm',
      'Kıl köklerini besleyen keratin ve argan içerikli bakım aşaması',
      '4 ila 6 hafta kalıcı form ve simetrik çerçeve',
    ],
    prepInfo:
      'İşlem sonrası ilk 24 saat kaşların su, buhar ve yağ bazlı temizleyicilerle temas etmemesi kalıcılığı maksimuma çıkarır.',
  },
  {
    id: 'kirpik-lifting',
    code: '08',
    category: 'Kaş & Kirpik',
    title: 'Keratin Kirpik Lifting & Siyah Pigment',
    duration: '50 Dakika',
    tagline: 'Takma kirpik hissi olmadan kıvrık, uzun ve belirgin bakışlar.',
    benefits: [
      'Kendi kirpiklerinizi dipten yukarı kaldıran özel silikon ped tekniği',
      'Rimel sürmeden yoğun siyah ve dolgun kirpik efekti',
      '6-8 hafta boyunca suya ve neme dayanıklı form',
    ],
    prepInfo:
      'Randevunuza göz makyajı ve rimel olmadan, lens kullanıyorsanız lenslerinizi çıkararak gelmeniz önerilir.',
  },
];

const REVIEWS = [
  {
    author: 'Selin K.',
    service: 'Lazer Epilasyon',
    date: '2 hafta önce',
    text: 'Güneşli Kirazlı Caddesi üzerinde bu kadar temiz, ferah ve gerçekten işini özenle yapan bir salon bulduğum için çok şanslıyım. Buz lazer seanslarımda hiç acı hissetmedim, 3. seansta bile harika sonuç aldım.',
  },
  {
    author: 'Merve A.',
    service: 'Medikal Cilt Bakımı',
    date: '1 ay önce',
    text: '419 yorumun neden bu kadar yüksek olduğunu içeri adım attığınız an anlıyorsunuz. Cilt analizimi detaylıca yapıp ihtiyacım olan bakımı uyguladılar. Yüzümdeki parlaklık günlerce sürdü.',
  },
  {
    author: 'Büşra D.',
    service: 'Kaş Laminasyon & Kirpik Lifting',
    date: '3 hafta önce',
    text: 'Kaşlarım çok düşüktü, yapılan laminasyon ve altın oran tasarım yüz ifademi tamamen değiştirdi. Randevu saatine sadık kalmaları ve güler yüzleri için teşekkür ederim.',
  },
];

export default function Demo06({ lead }) {
  const bizName = lead?.name || BIZ.name;
  const bizAddress = lead?.address || BIZ.address;

  const [agencyBarOpen, setAgencyBarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [expandedPrepId, setExpandedPrepId] = useState('hydrafacial');

  // VIP Booking Form State
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [selectedService, setSelectedService] = useState('Cilt Bakımı — Medikal Hydrafacial');
  const [preferredTime, setPreferredTime] = useState('Hafta İçi Öğleden Sonra');
  const [clientNote, setClientNote] = useState('');

  const filteredServices =
    activeCategory === 'Tümü'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const handleSelectForBooking = (service) => {
    setSelectedService(`${service.category} — ${service.title}`);
    const el = document.getElementById('vip-randevu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();
    const lines = [
      `Merhaba ${bizName}, VIP randevu oluşturmak istiyorum.`,
      clientName ? `Ad Soyad: ${clientName}` : null,
      clientPhone ? `Telefon: ${clientPhone}` : null,
      `İlgilendiğim İşlem: ${selectedService}`,
      `Tercih Edilen Zaman: ${preferredTime}`,
      clientNote ? `Notum: ${clientNote}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${BIZ.phoneWa}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const quickWaUrl = `https://wa.me/${BIZ.phoneWa}?text=${encodeURIComponent(
    `Merhaba ${bizName}, hizmetleriniz ve müsait randevu saatleriniz hakkında bilgi almak istiyorum.`
  )}`;

  const agencyWaUrl = `https://wa.me/${BIZ.agencyWa}?text=${encodeURIComponent(
    `Merhaba, ${bizName} için hazırlanan 7.500 TL anahtar teslim web sitesi demosunu inceledim. Detaylı bilgi almak istiyorum.`
  )}`;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(bizAddress)}`;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FAF7F2] selection:bg-[#C9A227] selection:text-[#0A0A0A]">
      {/* Agency Demo Bar */}
      {agencyBarOpen && (
        <div className="sticky top-0 z-50 border-b border-[#C9A227]/30 bg-[#111111]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
            <div className="flex items-center gap-2.5 text-[#E8DFC8]">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#C9A227]" />
              <span className="font-medium tracking-wide">
                Özel Tasarım Demo: <strong className="text-white">{bizName}</strong> · Anahtar Teslim:{' '}
                <strong className="text-[#C9A227]">7.500 TL</strong>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={agencyWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A227] px-3 py-1 font-semibold text-[#0A0A0A] transition hover:bg-[#DFB942]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{BIZ.agencyPhoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => setAgencyBarOpen(false)}
                aria-label="Demo bilgisini kapat"
                className="rounded-full p-1 text-neutral-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Editorial Navigation */}
      <header className="border-b border-white/10 bg-[#0A0A0A]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <a href="#top" className="group flex flex-col">
            <span className="font-display-serif text-2xl font-semibold tracking-[0.18em] text-white sm:text-3xl">
              {BIZ.shortName}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#C9A227]">
              Güzellik Salonu
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.2em] text-neutral-300 md:flex">
            <a href="#hizmetler" className="transition hover:text-[#C9A227]">
              Uygulamalar
            </a>
            <a href="#deneyim" className="transition hover:text-[#C9A227]">
              Klinik Standart
            </a>
            <a href="#yorumlar" className="transition hover:text-[#C9A227]">
              419+ Yorum
            </a>
            <a href="#vip-randevu" className="transition hover:text-[#C9A227]">
              İletişim
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={`tel:${BIZ.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium tracking-wider text-neutral-200 transition hover:border-[#C9A227]/60 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#C9A227]" />
              {BIZ.phoneDisplay}
            </a>
            <a
              href="#vip-randevu"
              className="inline-flex items-center gap-2 rounded-full bg-[#C9A227] px-5 py-2 text-xs font-semibold uppercase tracking-widest text-[#0A0A0A] transition hover:bg-[#DFB942]"
            >
              VIP Randevu
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Menüyü aç"
            className="rounded-lg border border-white/15 p-2 text-neutral-200 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#111111] px-4 py-5 md:hidden">
            <div className="flex flex-col gap-4 text-sm font-medium tracking-wider text-neutral-200">
              <a
                href="#hizmetler"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#C9A227]"
              >
                Uygulamalar & Lookbook
              </a>
              <a
                href="#deneyim"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#C9A227]"
              >
                Klinik Standart
              </a>
              <a
                href="#yorumlar"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#C9A227]"
              >
                419+ Google Yorumu
              </a>
              <a
                href="#vip-randevu"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#C9A227]"
              >
                VIP Randevu & Adres
              </a>
              <div className="mt-2 flex flex-col gap-2.5 border-t border-white/10 pt-4">
                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A227] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[#0A0A0A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp VIP Randevu
                </a>
                <a
                  href={`tel:${BIZ.phoneTel}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-medium text-white"
                >
                  <Phone className="h-4 w-4 text-[#C9A227]" />
                  {BIZ.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Rich Black (#0A0A0A) Editorial Hero */}
      <section id="top" className="relative overflow-hidden bg-[#0A0A0A] pb-20 pt-14 sm:pb-28 sm:pt-20">
        {/* Subtle Champagne Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-[#C9A227]/10 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-[#C9A227]/5 blur-[120px]"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A227]/40 bg-[#C9A227]/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#E8CF7D]">
                <Star className="h-3.5 w-3.5 fill-[#C9A227] text-[#C9A227]" />
                {BIZ.rating}★ Google Puanı · {BIZ.reviewCount} Doğrulanmış Yorum
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs tracking-wider text-neutral-400">
                <MapPin className="h-3.5 w-3.5 text-[#C9A227]" />
                {BIZ.district}
              </span>
            </div>

            <h1 className="font-display-serif text-4xl font-light leading-[1.06] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-7xl">
              Güzelliğinize{' '}
              <span className="italic text-[#C9A227]">Zamansız</span>{' '}
              ve Seçkin Bir İmza.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              Güneşli Kirazlı Caddesi’nde yer alan <strong className="font-medium text-white">{bizName}</strong>;
              kişiye özel cilt protokolleri, acısız buz lazer teknolojisi, bölgesel şekillendirme ve doğal kaş-kirpik
              tasarımıyla klinik hijyeni butik konforla buluşturur.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C9A227] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] shadow-lg shadow-[#C9A227]/15 transition hover:bg-[#DFB942]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp VIP Randevu
              </a>
              <a
                href="#hizmetler"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF7F2] transition hover:border-[#C9A227] hover:text-[#C9A227]"
              >
                Hizmet Lookbook
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>

            {/* Editorial Hairline Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 sm:max-w-lg">
              <div>
                <div className="font-display-serif text-3xl font-medium text-[#C9A227] sm:text-4xl">
                  4.9<span className="text-xl">★</span>
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                  Google Memnuniyeti
                </div>
              </div>
              <div>
                <div className="font-display-serif text-3xl font-medium text-white sm:text-4xl">
                  419+
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                  Gerçek Yorum
                </div>
              </div>
              <div>
                <div className="font-display-serif text-3xl font-medium text-white sm:text-4xl">
                  %100
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                  Klinik Hijyen
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Atelier Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-[#C9A227]/30 bg-gradient-to-b from-[#161616] to-[#0E0E0E] p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C9A227]">
                    ZEYN ATELIER · GÜNEŞLİ
                  </span>
                  <h2 className="font-display-serif mt-1 text-2xl font-medium text-white">
                    Seans Öncesi Şeffaflık
                  </h2>
                </div>
                <Award className="h-7 w-7 text-[#C9A227]" />
              </div>

              <ul className="mt-6 space-y-4 text-sm text-neutral-300">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]" />
                  <span>
                    <strong className="text-white">Ücretsiz Ön Cilt & Kıl Analizi:</strong> İşlem öncesi uzman
                    ekibimizle size özel protokol belirlenir.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]" />
                  <span>
                    <strong className="text-white">Tek Kullanımlık Steril Ekipman:</strong> Her misafirimiz için
                    kişiye özel hijyen seti açılır.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]" />
                  <span>
                    <strong className="text-white">Onaylı Yeni Nesil Cihazlar:</strong> 4 mevsim konforlu buz
                    lazer ve medikal cilt bakım sistemleri.
                  </span>
                </li>
              </ul>

              <div className="mt-7 rounded-xl border border-white/10 bg-black/40 p-4">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#C9A227]" />
                    Pzt – Cmt: 09:30 – 20:00
                  </span>
                  <span className="text-[#C9A227]">Randevu ile</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                  {bizAddress}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Warm Ivory (#FAF7F2) Service Lookbook */}
      <section id="hizmetler" className="bg-[#FAF7F2] py-20 text-[#141414] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#141414]/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9E7B13]">
                Hizmet Lookbook
              </span>
              <h2 className="font-display-serif mt-2 text-4xl font-normal tracking-tight text-[#0A0A0A] sm:text-5xl">
                Uzmanlık <span className="italic text-[#9E7B13]">Koleksiyonumuz</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-neutral-600">
              İlgilendiğiniz kategoriyi seçin; uygulama detaylarını ve randevu öncesi şeffaf{' '}
              <strong className="font-semibold text-[#0A0A0A]">Seans Hazırlığı</strong> rehberini inceleyin.
            </p>
          </div>

          {/* Interactive Service Category Filter */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                    isActive
                      ? 'bg-[#0A0A0A] text-[#FAF7F2] shadow-md'
                      : 'border border-[#141414]/15 bg-white text-[#141414] hover:border-[#C9A227] hover:text-[#9E7B13]'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-[#C9A227]' : 'text-[#9E7B13]'}`} />
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Service Editorial Grid */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredServices.map((service) => {
              const isPrepOpen = expandedPrepId === service.id;
              return (
                <article
                  key={service.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#141414]/10 bg-white p-7 transition duration-300 hover:border-[#C9A227]/60 hover:shadow-xl hover:shadow-[#C9A227]/5 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display-serif text-2xl font-medium text-[#C9A227]">
                        {service.code} /
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#FAF7F2] px-3 py-1 text-[11px] font-medium text-[#141414]">
                          {service.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500">
                          <Clock className="h-3.5 w-3.5 text-[#9E7B13]" />
                          {service.duration}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display-serif mt-4 text-2xl font-semibold text-[#0A0A0A] sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{service.tagline}</p>

                    <ul className="mt-5 space-y-2 border-t border-[#141414]/10 pt-5 text-sm text-neutral-700">
                      {service.benefits.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Transparent Session Prep Info Toggle */}
                    <div className="mt-5 rounded-xl border border-[#C9A227]/30 bg-[#FAF7F2] p-4">
                      <button
                        type="button"
                        onClick={() => setExpandedPrepId(isPrepOpen ? null : service.id)}
                        className="flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Info className="h-4 w-4 text-[#9E7B13]" />
                          Seans Hazırlığı & Bakım Notu
                        </span>
                        <span className="text-[#9E7B13]">{isPrepOpen ? 'Gizle' : 'İncele'}</span>
                      </button>
                      {isPrepOpen && (
                        <p className="mt-2.5 border-t border-[#141414]/10 pt-2.5 text-xs leading-relaxed text-neutral-600">
                          {service.prepInfo}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectForBooking(service)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF7F2] transition hover:bg-[#C9A227] hover:text-[#0A0A0A]"
                    >
                      Bu İşlem İçin VIP Randevu
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={`https://wa.me/${BIZ.phoneWa}?text=${encodeURIComponent(
                        `Merhaba ${bizName}, "${service.title}" işlemi için bilgi ve randevu almak istiyorum.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E7B13] underline-offset-4 hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Fiyat & Müsaitlik Sor
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clinical Standards & 419+ Google Reviews Section */}
      <section id="deneyim" className="border-t border-white/10 bg-[#111111] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C9A227]">
                Neden ZEYN Güzellik?
              </span>
              <h2 className="font-display-serif mt-3 text-4xl font-normal text-[#FAF7F2] sm:text-5xl">
                Güneşli’nin En Çok Tercih Edilen{' '}
                <span className="italic text-[#C9A227]">4.9★</span> Salonu
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                419 misafirimizin ortak değerlendirmesiyle oluşan yüksek memnuniyetimiz; şeffaf danışmanlık,
                steril uygulama odaları ve sonuç odaklı cihaz parkurumuzun doğal yansımasıdır.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#0A0A0A] p-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A227]" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">Kişiye Özel Dozaj & Protokol</h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                      Her cilt ve kıl yapısı farklıdır; standart ayarlar yerine size özel parametrelerle çalışılır.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#0A0A0A] p-4">
                  <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A227]" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">Bekletmeyen Randevu Disiplini</h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                      Seans saatiniz yalnızca size ayrılır; kalabalık bekleme olmadan huzurlu bir deneyim sunulur.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Reviews Editorial Cards */}
            <div id="yorumlar" className="lg:col-span-7">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5 text-[#C9A227]">
                    <Star className="h-4 w-4 fill-[#C9A227]" />
                    <Star className="h-4 w-4 fill-[#C9A227]" />
                    <Star className="h-4 w-4 fill-[#C9A227]" />
                    <Star className="h-4 w-4 fill-[#C9A227]" />
                    <Star className="h-4 w-4 fill-[#C9A227]" />
                  </div>
                  <span className="text-xs font-medium text-neutral-300">
                    {BIZ.rating} / 5.0 · {BIZ.reviewCount} Google Yorumu
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-1">
                {REVIEWS.map((rev) => (
                  <div
                    key={rev.author}
                    className="rounded-2xl border border-white/10 bg-[#0A0A0A] p-6 transition hover:border-[#C9A227]/40"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A227]/40 bg-[#C9A227]/10 font-display-serif text-base font-semibold text-[#C9A227]">
                          {rev.author.charAt(0)}
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-white">{rev.author}</div>
                          <div className="text-[11px] text-[#C9A227]">{rev.service}</div>
                        </div>
                      </div>
                      <span className="text-xs text-neutral-500">{rev.date} · Google</span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-neutral-300">“{rev.text}”</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instant WhatsApp VIP Booking & Location */}
      <section id="vip-randevu" className="bg-[#FAF7F2] py-20 text-[#141414] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Booking Form */}
            <div className="rounded-3xl border border-[#141414]/10 bg-white p-7 shadow-xl shadow-black/5 sm:p-10 lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9E7B13]">
                Anında WhatsApp VIP Randevu
              </span>
              <h2 className="font-display-serif mt-2 text-3xl font-medium text-[#0A0A0A] sm:text-4xl">
                Size Özel Saatinizi <span className="italic text-[#9E7B13]">Ayırtın</span>
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Formu doldurduğunuzda bilgileriniz doğrudan {bizName} WhatsApp danışmanımıza hazır mesaj olarak
                iletilir.
              </p>

              <form onSubmit={handleWhatsAppBooking} className="mt-7 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                      Adınız Soyadınız
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Örn: Ayşe Yılmaz"
                      className="w-full rounded-xl border border-[#141414]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0A0A0A] outline-none transition focus:border-[#C9A227] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                      Telefon (Opsiyonel)
                    </label>
                    <input
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="05xx xxx xx xx"
                      className="w-full rounded-xl border border-[#141414]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0A0A0A] outline-none transition focus:border-[#C9A227] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                      Hizmet / İşlem Seçimi
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full rounded-xl border border-[#141414]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0A0A0A] outline-none transition focus:border-[#C9A227] focus:bg-white"
                    >
                      <option value="Cilt Bakımı — Medikal Hydrafacial">
                        Cilt Bakımı — Medikal Hydrafacial
                      </option>
                      <option value="Cilt Bakımı — Anti-Aging Kolajen">
                        Cilt Bakımı — Anti-Aging Kolajen
                      </option>
                      <option value="Lazer Epilasyon — 4 Mevsim Buz Lazer">
                        Lazer Epilasyon — 4 Mevsim Buz Lazer
                      </option>
                      <option value="Lazer Epilasyon — Hassas Bölge & Yüz">
                        Lazer Epilasyon — Hassas Bölge & Yüz
                      </option>
                      <option value="Bölgesel İncelme — G5 Selülit Terapisi">
                        Bölgesel İncelme — G5 Selülit Terapisi
                      </option>
                      <option value="Bölgesel İncelme — EMS & Lenf Drenaj">
                        Bölgesel İncelme — EMS & Lenf Drenaj
                      </option>
                      <option value="Kaş & Kirpik — Kaş Laminasyonu">
                        Kaş & Kirpik — Kaş Laminasyonu
                      </option>
                      <option value="Kaş & Kirpik — Keratin Kirpik Lifting">
                        Kaş & Kirpik — Keratin Kirpik Lifting
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                      Tercih Edilen Zaman
                    </label>
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full rounded-xl border border-[#141414]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0A0A0A] outline-none transition focus:border-[#C9A227] focus:bg-white"
                    >
                      <option value="En Yakın Müsaitlik">En Yakın Müsaitlik</option>
                      <option value="Hafta İçi Sabah (09:30 - 13:00)">Hafta İçi Sabah (09:30 - 13:00)</option>
                      <option value="Hafta İçi Öğleden Sonra">Hafta İçi Öğleden Sonra</option>
                      <option value="Cumartesi">Cumartesi</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                    Özel Notunuz (Opsiyonel)
                  </label>
                  <textarea
                    rows={3}
                    value={clientNote}
                    onChange={(e) => setClientNote(e.target.value)}
                    placeholder="Ön cilt analizi veya paket bilgisi talep ediyorum..."
                    className="w-full rounded-xl border border-[#141414]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0A0A0A] outline-none transition focus:border-[#C9A227] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0A0A0A] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF7F2] transition hover:bg-[#C9A227] hover:text-[#0A0A0A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp ile VIP Randevu Gönder
                </button>
              </form>
            </div>

            {/* Salon Contact & Address Card */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#0A0A0A] p-8 text-[#FAF7F2] sm:p-10 lg:col-span-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C9A227]">
                  Salon Bilgileri
                </span>
                <h3 className="font-display-serif mt-2 text-3xl font-medium text-white">
                  {bizName}
                </h3>
                <p className="mt-2 text-sm text-neutral-400">
                  Güneşli merkezde kolay ulaşım, ferah uygulama odaları ve size özel misafirperverlik.
                </p>

                <div className="mt-8 space-y-5 border-t border-white/10 pt-7 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A227]" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-neutral-400">Adres</div>
                      <div className="mt-1 text-neutral-200">{bizAddress}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A227]" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-neutral-400">
                        Telefon & WhatsApp
                      </div>
                      <a
                        href={`tel:${BIZ.phoneTel}`}
                        className="mt-1 block text-base font-semibold text-white hover:text-[#C9A227]"
                      >
                        {BIZ.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A227]" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-neutral-400">
                        Çalışma Saatleri
                      </div>
                      <div className="mt-1 text-neutral-200">Pazartesi – Cumartesi: 09:30 – 20:00</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 pt-4">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C9A227]/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#C9A227] transition hover:bg-[#C9A227] hover:text-[#0A0A0A]"
                >
                  <MapPin className="h-4 w-4" />
                  Google Haritalar’da Yol Tarifi Al
                </a>
                <a
                  href={`tel:${BIZ.phoneTel}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#C9A227]" />
                  Hemen Ara: {BIZ.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rich Black (#0A0A0A) Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#0A0A0A] py-12 text-neutral-400">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="font-display-serif text-2xl font-semibold tracking-[0.18em] text-white">
              {BIZ.shortName}
            </div>
            <div className="mt-1 text-xs text-neutral-400">
              {bizName} · {bizAddress}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#C9A227]">
              <Star className="h-3.5 w-3.5 fill-[#C9A227]" />
              {BIZ.rating}★ ({BIZ.reviewCount} Google Yorumu)
            </span>
            <a href={`tel:${BIZ.phoneTel}`} className="hover:text-white">
              {BIZ.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
