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
  Wrench,
  Layers,
  Zap,
  Crosshair,
  Ruler,
  Sliders,
  Menu,
  X,
  ChevronRight,
  Award,
  FileText,
} from 'lucide-react';

const SERVICES = [
  {
    id: 'derin-delik',
    code: 'OP-01 // GUN-DRILL',
    title: 'CNC Derin Delik Delme',
    shortDesc: 'Yüksek L/D oranlı soğutma, yağlama ve itici kanallarında sıfır sapma.',
    description:
      'Plastik enjeksiyon, alüminyum döküm ve sıcak dövme kalıplarında çapı küçük, boyu uzun deliklerin tek seferde ve eksen kaçıklığı olmadan işlenmesi.',
    specs: [
      { label: 'Çap Aralığı', value: 'Ø 4 mm – Ø 50 mm' },
      { label: 'Maks. Delik Boyu', value: '1.800 mm (Tek/Çift Yön)' },
      { label: 'Eksenel Sapma', value: '±0.05 mm / 500 mm' },
      { label: 'Yüzey Kalitesi', value: 'Ra 0.8 – 1.6 µm' },
    ],
    materials: ['1.2344 Sıcak İş', '1.2738 Kalıp Çeliği', '4140 / 4340', 'Alüminyum 7075'],
    highlights: [
      'Açısal ve kademeli soğutma kanalı delme',
      'Yüksek basınçlı yağ soğutmalı talaş tahliyesi',
      'Tek bağlamada çoklu koordinat delik operasyonu',
    ],
  },
  {
    id: 'borverk',
    code: 'OP-02 // BORING-MILL',
    title: 'CNC Borverk İşleme',
    shortDesc: 'Ağır sanayi gövdeleri, yataklama yuvaları ve büyük parça hassas işleme.',
    description:
      'Büyük boyutlu makina şaseleri, redüktör gövdeleri, pres blokları ve kalıp hamillerinin yüksek rijitlikte frezeleme ve hassas bara işleme operasyonları.',
    specs: [
      { label: 'X / Y / Z Hareket', value: '2.500 × 1.600 × 1.400 mm' },
      { label: 'Konumlama Hassasiyeti', value: '±0.01 mm' },
      { label: 'Maks. Parça Ağırlığı', value: '6.000 kg' },
      { label: 'Tabla Tipi', value: 'Döner B-Ekseni / İndeksli' },
    ],
    materials: ['GG25 / GGG50 Döküm', 'St52 Kaynaklı Gövde', 'CK45 / 1040', '2311 / 2738 Blok'],
    highlights: [
      'Eş merkezli rulman ve mil yataklama baralama',
      'Büyük yüzeylerde yüksek paralellik ve gönyeleme',
      'Kaynaklı konstrüksiyon sonrası gerilim giderme sonrası finisaj',
    ],
  },
  {
    id: 'kalip-seti',
    code: 'OP-03 // MOLD-BASE',
    title: 'Kalıp Seti İmalatı',
    shortDesc: 'Özel ölçü plastik, zamak ve sac kalıp hamilleri ile komple set işleme.',
    description:
      'Standart dışı veya özel projelere uygun kalıp setlerinin ham işleme, kolon-burç deliklerinin koordinatlı delinmesi, cep boşaltma ve taşlamaya hazır teslimi.',
    specs: [
      { label: 'Plaka Ebatları', value: '150×150 – 1.800×1.400 mm' },
      { label: 'Kolon-Burç Alıştırma', value: 'H7 / g6 Hassas Tolerans' },
      { label: 'Paralellik Toleransı', value: '0.02 mm / 1.000 mm' },
      { label: 'Teslimat Durumu', value: 'Kaba + Finisaj / Taşlı' },
    ],
    materials: ['1.1730 (C45U)', '1.2311 / 1.2312', '1.2738 HH', '1.2083 Paslanmaz'],
    highlights: [
      'Dişi-erkek plaka ve itici grubunun eş zamanlı işlenmesi',
      'Maça kanalı, kilit yuvası ve yolluk burcu yatakları',
      'İkitelli OSB içi hızlı numune ve acil revizyon desteği',
    ],
  },
];

const REVIEWS = [
  {
    author: 'Murat K.',
    role: 'Kalıp Atölyesi Sahibi · İkitelli',
    text: '1.2738 kalıp setimizin 600 mm boyundaki soğutma deliklerinde sıfır kaçıklıkla teslim aldık. Söz verdikleri gün ve saatte hazır ettiler.',
    rating: 5,
  },
  {
    author: 'Hakan Y.',
    role: 'Makina İmalat Mühendisi',
    text: 'Borverk işleme hassasiyeti ve teknik iletişimleri çok net. Eskoop içinde güvenilir fason işleme ortağımız.',
    rating: 5,
  },
  {
    author: 'Selim D.',
    role: 'Otomotiv Yan Sanayi',
    text: 'Acil bir kalıp seti revizyonumuzu hafta sonuna bırakmadan çözdüler. İşçilik ve ölçü kalitesi 5 yıldızı sonuna kadar hak ediyor.',
    rating: 5,
  },
];

export default function Demo09({ lead }) {
  const [showAgencyBar, setShowAgencyBar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState('derin-delik');

  // Interactive Machining Spec & Quote Builder State
  const [quoteProcess, setQuoteProcess] = useState('Derin Delik Delme');
  const [quoteMaterial, setQuoteMaterial] = useState('1.2344 / Sıcak İş Çeliği');
  const [quoteSpecNote, setQuoteSpecNote] = useState('');
  const [quoteUrgency, setQuoteUrgency] = useState('Standart Termin');

  const businessName = lead?.name || 'Kamil Makina Kalıp Seti';
  const phoneDisplay = '0536 896 92 53';
  const phoneWa = '905368969253';
  const address =
    'Atatürk Oto, İkitelli OSB, 21. Sk. Eskoop San. Sit No: D:617, 34480 Başakşehir/İstanbul';

  const activeService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  const handleSelectForQuote = (processTitle) => {
    setQuoteProcess(processTitle);
    const el = document.getElementById('teklif-olusturucu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSendWhatsAppQuote = (e) => {
    e.preventDefault();
    const specText = quoteSpecNote.trim()
      ? quoteSpecNote.trim()
      : 'Teknik resim / ölçü detayını mesajda paylaşacağım.';
    const message = [
      `Merhaba Kamil Makina, web sitenizden teknik teklif talebi oluşturuyorum:`,
      `• İşlem Türü: ${quoteProcess}`,
      `• Malzeme: ${quoteMaterial}`,
      `• Çap / Ölçü Notu: ${specText}`,
      `• Termin Önceliği: ${quoteUrgency}`,
    ].join('\n');

    window.open(
      `https://wa.me/${phoneWa}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      className="min-h-screen bg-white text-black font-sans selection:bg-[#0047FF] selection:text-white"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(0, 71, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 71, 255, 0.05) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }}
    >
      {/* Dismissible Agency Demo Bar */}
      {showAgencyBar && (
        <div className="bg-black text-white border-b-2 border-black px-4 py-2.5 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 font-mono">
              <span className="inline-block px-2 py-0.5 bg-[#0047FF] text-white font-bold uppercase tracking-wider text-[11px]">
                DEMO
              </span>
              <span className="font-medium text-neutral-100">
                Özel Tasarım Demo: <strong className="text-white">Kamil Makina</strong> · Anahtar
                Teslim: <strong className="text-[#60A5FA]">7.500 TL</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <a
                href={`https://wa.me/905457880235?text=${encodeURIComponent(
                  'Merhaba, Kamil Makina (7.500 TL Anahtar Teslim) web tasarım demosu hakkında bilgi almak istiyorum.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#0047FF] hover:bg-blue-600 text-white font-mono font-bold px-3 py-1 border border-white/20 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>0545 788 02 35</span>
              </a>
              <button
                type="button"
                onClick={() => setShowAgencyBar(false)}
                aria-label="Demo barını kapat"
                className="p-1 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation */}
      <header className="bg-white border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 bg-[#0047FF] border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center text-white group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-[2px_2px_0px_#000] transition-all">
              <Crosshair className="w-6 h-6" />
            </div>
            <div>
              <div className="font-black text-lg sm:text-xl tracking-tight leading-none uppercase">
                KAMİL MAKİNA
              </div>
              <div className="font-mono text-[11px] text-[#0047FF] font-bold tracking-widest mt-1">
                DERİN DELİK · BORVERK · KALIP SETİ
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7 font-bold text-sm uppercase tracking-wide">
            <a href="#hizmetler" className="hover:text-[#0047FF] transition-colors">
              İşlem Kapasitesi
            </a>
            <a href="#teklif-olusturucu" className="hover:text-[#0047FF] transition-colors">
              Teklif Oluşturucu
            </a>
            <a href="#yorumlar" className="hover:text-[#0047FF] transition-colors">
              Referans &amp; Yorumlar
            </a>
            <a href="#iletisim" className="hover:text-[#0047FF] transition-colors">
              İletişim
            </a>
          </nav>

          {/* Header Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${phoneWa}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border-2 border-black font-mono text-sm font-bold shadow-[3px_3px_0px_#000] hover:bg-neutral-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            >
              <Phone className="w-4 h-4 text-[#0047FF]" />
              <span>{phoneDisplay}</span>
            </a>
            <a
              href="#teklif-olusturucu"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0047FF] text-white border-2 border-black font-bold text-sm uppercase tracking-wide shadow-[3px_3px_0px_#000] hover:bg-blue-700 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            >
              <span>Teklif Al</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 border-2 border-black bg-white shadow-[2px_2px_0px_#000]"
            aria-label="Menüyü aç/kapat"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t-2 border-black bg-white p-4 space-y-3">
            <a
              href="#hizmetler"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-bold uppercase text-sm py-2 border-b border-neutral-200"
            >
              İşlem Kapasitesi
            </a>
            <a
              href="#teklif-olusturucu"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-bold uppercase text-sm py-2 border-b border-neutral-200"
            >
              Teklif Oluşturucu
            </a>
            <a
              href="#yorumlar"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-bold uppercase text-sm py-2 border-b border-neutral-200"
            >
              Referans &amp; Yorumlar
            </a>
            <a
              href="#iletisim"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-bold uppercase text-sm py-2"
            >
              İletişim
            </a>
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={`tel:${phoneWa}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-white border-2 border-black font-mono font-bold shadow-[3px_3px_0px_#000]"
              >
                <Phone className="w-4 h-4 text-[#0047FF]" />
                <span>{phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Monospace Technical Badges */}
              <div className="flex flex-wrap items-center gap-2.5 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white font-mono text-xs font-bold uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-[#60A5FA]" />
                  İKİTELLİ OSB · ESKOOP D:617
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0047FF] text-white font-mono text-xs font-bold uppercase tracking-wider border-2 border-black">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  5.0★ GOOGLE (4 YORUM)
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.05] uppercase mb-6">
                MİKRON HASSASİYETİNDE{' '}
                <span className="bg-[#0047FF] text-white px-2 inline-block border-2 border-black shadow-[4px_4px_0px_#000] mt-1">
                  DERİN DELİK
                </span>{' '}
                BORVERK &amp; KALIP SETİ
              </h1>

              <p className="text-base sm:text-lg text-neutral-800 font-medium leading-relaxed max-w-2xl mb-8 bg-white/90 border-l-4 border-[#0047FF] pl-4 py-1">
                <strong>{businessName}</strong>; İkitelli OSB Eskoop Sanayi Sitesi’ndeki CNC
                parkuru ile plastik enjeksiyon, metal kalıp ve ağır makina imalatçıları için
                sıfır sapmalı derin delik delme, hassas borverk ve özel kalıp seti işleme
                hizmetleri sunar.
              </p>
            </div>

            {/* Hero CTA Row */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#teklif-olusturucu"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#0047FF] text-white font-black uppercase tracking-wide text-sm sm:text-base border-2 border-black shadow-[5px_5px_0px_#000] hover:bg-blue-700 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all"
              >
                <Sliders className="w-5 h-5" />
                <span>Hızlı Teknik Teklif Oluştur</span>
              </a>
              <a
                href={`https://wa.me/${phoneWa}?text=${encodeURIComponent(
                  'Merhaba Kamil Makina, CNC derin delik / borverk / kalıp seti işleme için bilgi almak istiyorum.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-white text-black font-black uppercase tracking-wide text-sm sm:text-base border-2 border-black shadow-[5px_5px_0px_#000] hover:bg-neutral-100 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all"
              >
                <MessageCircle className="w-5 h-5 text-[#0047FF]" />
                <span>WhatsApp · {phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Neo-Brutalist Blueprint Spec Sheet */}
          <div className="lg:col-span-5 bg-white border-2 border-black shadow-[6px_6px_0px_#000] flex flex-col">
            {/* Blueprint Top Header */}
            <div className="bg-black text-white px-5 py-3 flex items-center justify-between font-mono text-xs">
              <span className="font-bold tracking-widest uppercase text-[#60A5FA]">
                BLUEPRINT // SPEC-KM09
              </span>
              <span>TOLERANS: ±0.01 MM</span>
            </div>

            {/* CAD Crosshair Schematic */}
            <div className="p-5 border-b-2 border-black bg-[#F8FAFF] relative overflow-hidden">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#0047FF] font-bold mb-3">
                <span>KESİT: B-B (DERİN DELİK &amp; BARA)</span>
                <span>ÖLÇEK 1:1</span>
              </div>
              <svg
                viewBox="0 0 360 150"
                className="w-full h-36 border-2 border-black bg-white"
                aria-label="Mühendislik teknik çizim şeması"
              >
                {/* Grid inside SVG */}
                <defs>
                  <pattern id="bp-grid" width="18" height="18" patternUnits="userSpaceOnUse">
                    <path
                      d="M 18 0 L 0 0 0 18"
                      fill="none"
                      stroke="rgba(0,71,255,0.12)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="360" height="150" fill="url(#bp-grid)" />
                {/* Mold block outline */}
                <rect
                  x="40"
                  y="32"
                  width="240"
                  height="86"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="2.5"
                />
                {/* Center axis line */}
                <line
                  x1="15"
                  y1="75"
                  x2="345"
                  y2="75"
                  stroke="#0047FF"
                  strokeWidth="1.5"
                  strokeDasharray="8 4 2 4"
                />
                {/* Deep hole channel */}
                <rect
                  x="40"
                  y="64"
                  width="205"
                  height="22"
                  fill="rgba(0, 71, 255, 0.14)"
                  stroke="#0047FF"
                  strokeWidth="2"
                />
                {/* Drill tip */}
                <polygon points="245,64 260,75 245,86" fill="#0047FF" />
                {/* Dimension callouts */}
                <line x1="40" y1="20" x2="260" y2="20" stroke="#000" strokeWidth="1.5" />
                <line x1="40" y1="15" x2="40" y2="28" stroke="#000" strokeWidth="1.5" />
                <line x1="260" y1="15" x2="260" y2="28" stroke="#000" strokeWidth="1.5" />
                <text
                  x="150"
                  y="15"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fill="#000"
                >
                  L MAX = 1800 MM
                </text>
                <text
                  x="305"
                  y="68"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fill="#0047FF"
                >
                  Ø 4-50
                </text>
                <text
                  x="305"
                  y="88"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fill="#000"
                >
                  H7 / ±0.01
                </text>
              </svg>
            </div>

            {/* Key Capability Matrix */}
            <div className="p-5 grid grid-cols-2 gap-3 bg-white flex-1">
              <div className="border-2 border-black p-3 bg-white">
                <div className="font-mono text-[11px] text-neutral-600 uppercase">
                  Derin Delik
                </div>
                <div className="font-black text-lg text-[#0047FF] mt-0.5">Ø 4 – 50 mm</div>
              </div>
              <div className="border-2 border-black p-3 bg-white">
                <div className="font-mono text-[11px] text-neutral-600 uppercase">
                  Borverk X-Y
                </div>
                <div className="font-black text-lg text-black mt-0.5">2500 × 1600</div>
              </div>
              <div className="border-2 border-black p-3 bg-white">
                <div className="font-mono text-[11px] text-neutral-600 uppercase">
                  Kalıp Seti
                </div>
                <div className="font-black text-lg text-black mt-0.5">H7 / g6 Set</div>
              </div>
              <div className="border-2 border-black p-3 bg-[#0047FF] text-white">
                <div className="font-mono text-[11px] text-blue-100 uppercase">
                  Atölye Konum
                </div>
                <div className="font-black text-lg mt-0.5">Eskoop D:617</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Services & Technical Capacity Section */}
      <section id="hizmetler" className="border-y-2 border-black bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#0047FF] mb-2">
                // TEKNİK İŞLEME KAPASİTESİ
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
                3 Ana Disiplinde Fason &amp; Özel İmalat
              </h2>
            </div>
            <div className="font-mono text-xs bg-black text-white px-3 py-2 border-2 border-black">
              İKİTELLİ OSB · AYNI GÜN TEKNİK RESİM İNCELEME
            </div>
          </div>

          {/* Interactive Service Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {SERVICES.map((service) => {
              const isActive = service.id === activeServiceId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveServiceId(service.id)}
                  className={`text-left p-5 border-2 border-black transition-all ${
                    isActive
                      ? 'bg-[#0047FF] text-white shadow-[5px_5px_0px_#000] -translate-y-0.5'
                      : 'bg-white text-black shadow-[4px_4px_0px_#000] hover:bg-neutral-50'
                  }`}
                >
                  <div
                    className={`font-mono text-xs font-bold mb-1.5 ${
                      isActive ? 'text-blue-100' : 'text-[#0047FF]'
                    }`}
                  >
                    {service.code}
                  </div>
                  <div className="font-black text-xl uppercase tracking-tight mb-1">
                    {service.title}
                  </div>
                  <p
                    className={`text-sm font-medium ${
                      isActive ? 'text-blue-50' : 'text-neutral-600'
                    }`}
                  >
                    {service.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Service Blueprint Detail Card */}
          <div className="border-2 border-black bg-[#F8FAFF] shadow-[6px_6px_0px_#000] grid lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-8 border-b-2 lg:border-b-0 lg:border-r-2 border-black">
              <div className="inline-block font-mono text-xs font-bold bg-black text-white px-2.5 py-1 mb-4">
                {activeService.code}
              </div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase mb-3">
                {activeService.title}
              </h3>
              <p className="text-neutral-800 font-medium leading-relaxed mb-6">
                {activeService.description}
              </p>

              <div className="mb-6">
                <div className="font-mono text-xs font-bold uppercase text-neutral-600 mb-3">
                  Operasyon Avantajları:
                </div>
                <ul className="space-y-2.5">
                  {activeService.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 font-semibold text-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#0047FF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-mono text-xs font-bold uppercase text-neutral-600 mb-2.5">
                  İşlenen Başlıca Malzemeler:
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeService.materials.map((mat) => (
                    <span
                      key={mat}
                      className="px-3 py-1 bg-white border-2 border-black font-mono text-xs font-bold"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Specs Table */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-white flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs font-bold uppercase text-[#0047FF] mb-4 flex items-center gap-2">
                  <Ruler className="w-4 h-4" />
                  <span>TEKNİK PARAMETRE TABLOSU</span>
                </div>
                <div className="divide-y-2 divide-black border-2 border-black">
                  {activeService.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="p-3.5 flex items-center justify-between gap-4 bg-white"
                    >
                      <span className="font-mono text-xs font-bold text-neutral-600 uppercase">
                        {spec.label}
                      </span>
                      <span className="font-black text-sm text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSelectForQuote(activeService.title)}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-black text-white font-black uppercase text-sm tracking-wide border-2 border-black shadow-[4px_4px_0px_#0047FF] hover:bg-[#0047FF] transition-colors"
              >
                <span>Bu İşlem İçin Teklif Hazırla</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Machining Spec & Quote Builder */}
      <section id="teklif-olusturucu" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="border-2 border-black bg-white shadow-[8px_8px_0px_#000]">
          {/* Section Header */}
          <div className="bg-black text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-black">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-[#60A5FA]" />
              <h2 className="font-black text-lg sm:text-xl uppercase tracking-wide">
                İnteraktif İşleme &amp; Teklif Oluşturucu
              </h2>
            </div>
            <span className="font-mono text-xs text-[#60A5FA] font-bold">
              DİREKT WHATSAPP HATTI: {phoneDisplay}
            </span>
          </div>

          <form onSubmit={handleSendWhatsAppQuote} className="grid lg:grid-cols-12">
            {/* Left Form Inputs */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b-2 lg:border-b-0 lg:border-r-2 border-black">
              {/* Step 1: İşlem Türü */}
              <div>
                <label className="block font-mono text-xs font-bold uppercase tracking-wider mb-3">
                  01 / İŞLEM TÜRÜ SEÇİNİZ
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {['Derin Delik Delme', 'Borverk', 'Kalıp Seti'].map((type) => {
                    const selected = quoteProcess === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setQuoteProcess(type)}
                        className={`px-4 py-3 border-2 border-black font-bold text-sm uppercase transition-all ${
                          selected
                            ? 'bg-[#0047FF] text-white shadow-[3px_3px_0px_#000]'
                            : 'bg-white text-black hover:bg-neutral-100'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Malzeme Cinsi */}
              <div>
                <label className="block font-mono text-xs font-bold uppercase tracking-wider mb-3">
                  02 / MALZEME CİNSİ
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    '1.2344 / Sıcak İş Çeliği',
                    '1.2738 / Plastik Kalıp Çeliği',
                    '4140 / CK45 İmalat Çeliği',
                    'Alüminyum / Döküm / Diğer',
                  ].map((mat) => {
                    const selected = quoteMaterial === mat;
                    return (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setQuoteMaterial(mat)}
                        className={`px-3.5 py-2.5 border-2 border-black font-mono text-xs font-bold text-left transition-all ${
                          selected
                            ? 'bg-black text-white shadow-[3px_3px_0px_#0047FF]'
                            : 'bg-white text-black hover:bg-neutral-50'
                        }`}
                      >
                        {mat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Çap / Ölçü / Delik Sayısı Notu */}
              <div>
                <label
                  htmlFor="spec-note"
                  className="block font-mono text-xs font-bold uppercase tracking-wider mb-2"
                >
                  03 / ÇAP, BOY &amp; ÖLÇÜ NOTUNUZ
                </label>
                <input
                  id="spec-note"
                  type="text"
                  value={quoteSpecNote}
                  onChange={(e) => setQuoteSpecNote(e.target.value)}
                  placeholder="Örn: Ø 14 mm × 520 mm boy, 8 adet soğutma deliği veya 600×800 kalıp seti"
                  className="w-full px-4 py-3.5 border-2 border-black font-medium text-sm bg-[#F8FAFF] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0047FF]"
                />
              </div>

              {/* Step 4: Termin Önceliği */}
              <div>
                <label className="block font-mono text-xs font-bold uppercase tracking-wider mb-3">
                  04 / TERMİN ÖNCELİĞİ
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {['Standart Termin', 'Acil / Öncelikli', 'Seri / Sürekli İmalat'].map((urg) => {
                    const selected = quoteUrgency === urg;
                    return (
                      <button
                        key={urg}
                        type="button"
                        onClick={() => setQuoteUrgency(urg)}
                        className={`px-3.5 py-2 border-2 border-black font-mono text-xs font-bold transition-all ${
                          selected
                            ? 'bg-[#0047FF] text-white shadow-[2px_2px_0px_#000]'
                            : 'bg-white text-black hover:bg-neutral-100'
                        }`}
                      >
                        {urg}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Blueprint Summary & WhatsApp Action */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-[#F8FAFF] flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs font-bold uppercase text-[#0047FF] mb-3">
                  // CANLI İŞ EMRİ ÖZETİ
                </div>
                <div className="bg-white border-2 border-black p-5 shadow-[4px_4px_0px_#000] space-y-3 font-mono text-xs">
                  <div className="flex justify-between border-b border-neutral-200 pb-2">
                    <span className="text-neutral-500">FİRMA:</span>
                    <span className="font-bold text-black">KAMİL MAKİNA</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-2">
                    <span className="text-neutral-500">İŞLEM:</span>
                    <span className="font-bold text-[#0047FF]">{quoteProcess}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-2">
                    <span className="text-neutral-500">MALZEME:</span>
                    <span className="font-bold text-black text-right">{quoteMaterial}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-2">
                    <span className="text-neutral-500">TERMİN:</span>
                    <span className="font-bold text-black">{quoteUrgency}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block mb-1">ÖLÇÜ / NOT:</span>
                    <span className="font-bold text-black block bg-neutral-100 p-2 border border-black/20">
                      {quoteSpecNote.trim() || 'Belirtilmedi (WhatsApp üzerinden paylaşılacak)'}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-neutral-600 font-medium mt-4 leading-relaxed">
                  Butona tıkladığınızda teknik özetiniz otomatik olarak WhatsApp mesajına
                  dönüştürülür. Dilerseniz sohbet ekranından STEP / DXF / PDF teknik resminizi
                  anında iletebilirsiniz.
                </p>
              </div>

              <button
                type="submit"
                className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#0047FF] text-white font-black uppercase tracking-wide text-sm border-2 border-black shadow-[5px_5px_0px_#000] hover:bg-blue-700 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp ile Fiyat &amp; Termin Al</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Google 5.0★ Reviews & Trust Section */}
      <section id="yorumlar" className="border-t-2 border-black bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#0047FF] mb-2">
                // MÜŞTERİ MEMNUNİYETİ &amp; KALİTE GÜVENCESİ
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
                İkitelli OSB’de 5.0★ Güvenilir İş Ortağı
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0047FF] text-white border-2 border-black shadow-[3px_3px_0px_#000] font-mono text-sm font-bold">
              <Star className="w-4 h-4 fill-current" />
              <span>5.0 / 5.0 · 4 Doğrulanmış Google Yorumu</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((rev) => (
              <div
                key={rev.author}
                className="border-2 border-black bg-white p-6 shadow-[5px_5px_0px_#000] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#0047FF] mb-4">
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed mb-6">
                    “{rev.text}”
                  </p>
                </div>
                <div className="border-t-2 border-black pt-3">
                  <div className="font-black text-sm uppercase">{rev.author}</div>
                  <div className="font-mono text-xs text-neutral-600">{rev.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Blueprint Location Footer */}
      <footer id="iletisim" className="bg-black text-white border-t-2 border-black py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#0047FF] border-2 border-white flex items-center justify-center">
                  <Crosshair className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-black text-xl uppercase tracking-tight">
                    KAMİL MAKİNA
                  </div>
                  <div className="font-mono text-xs text-[#60A5FA]">
                    KALIP SETİ · CNC DERİN DELİK · BORVERK
                  </div>
                </div>
              </div>
              <p className="text-neutral-300 text-sm leading-relaxed max-w-md mb-6">
                İkitelli Organize Sanayi Bölgesi Eskoop Sanayi Sitesi’nde yüksek hassasiyetli CNC
                derin delik delme, borverk işleme ve kalıp seti imalatı.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${phoneWa}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-black font-mono text-sm font-bold border-2 border-white hover:bg-neutral-200 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0047FF]" />
                  <span>{phoneDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${phoneWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0047FF] text-white font-mono text-sm font-bold border-2 border-white hover:bg-blue-600 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Destek</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 border-2 border-white/25 p-5 bg-neutral-950">
              <div className="font-mono text-xs text-[#60A5FA] font-bold uppercase mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>ATÖLYE ADRESİ</span>
              </div>
              <p className="text-sm font-medium text-neutral-100 leading-relaxed mb-4">
                {address}
              </p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#60A5FA] hover:underline"
              >
                <span>Google Haritalar’da Yol Tarifi Al</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="lg:col-span-3 border-2 border-white/25 p-5 bg-neutral-950 font-mono text-xs space-y-3">
              <div className="text-[#60A5FA] font-bold uppercase flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>ÇALIŞMA SAATLERİ</span>
              </div>
              <div className="flex justify-between border-b border-white/15 pb-2">
                <span className="text-neutral-400">Pzt – Cuma:</span>
                <span className="font-bold">08:00 – 18:30</span>
              </div>
              <div className="flex justify-between border-b border-white/15 pb-2">
                <span className="text-neutral-400">Cumartesi:</span>
                <span className="font-bold">08:30 – 14:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Pazar:</span>
                <span className="text-neutral-400">Kapalı</span>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-neutral-400">
            <span>© {new Date().getFullYear()} Kamil Makina Kalıp Seti · İkitelli OSB, İstanbul</span>
            <span>CNC Derin Delik · Borverk · Kalıp Seti İmalatı</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
