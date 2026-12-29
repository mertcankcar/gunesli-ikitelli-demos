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
  Award,
  Menu,
  X,
  ChevronRight,
  Wrench,
  Layers,
  Zap,
  Activity,
} from 'lucide-react';

const CAPABILITIES = [
  {
    id: 'plastik',
    code: 'SYS-01',
    title: 'Plastik Enjeksiyon Kalıpları',
    shortTitle: 'Plastik Enjeksiyon',
    tolerance: '±0.01 mm',
    steel: '1.2344 / 1.2738 / NAK80',
    leadTime: '15 - 28 İş Günü',
    summary:
      'Otomotiv, beyaz eşya, elektrik-elektronik ve medikal sektörleri için çok gözlü, sıcak yolluklu ve yüksek çevrim ömürlü plastik enjeksiyon kalıpları.',
    specs: [
      '3D CAD/CAM kalıp tasarımı ve akış analizi desteği',
      'Sertleştirilmiş çelik çekirdek ve hassas maça mekanizmaları',
      'Ayna polisaj ve dokulu yüzey (EDM / erozyon) seçenekleri',
      'Deneme baskısı (T0 / T1) ve ölçü kontrol raporu teslimi',
    ],
  },
  {
    id: 'sac',
    code: 'SYS-02',
    title: 'Sac Metal & Progresif Kalıplar',
    shortTitle: 'Sac Metal',
    tolerance: '±0.02 mm',
    steel: '1.2379 (D2) / Sverker 21',
    leadTime: '12 - 25 İş Günü',
    summary:
      'Seri üretime uygun kesme, bükme, sıvama ve progresif sac metal kalıpları ile yüksek adetli pres hatlarında sıfır çapak ve tekrarlanabilir kalite.',
    specs: [
      'Progresif, transfer ve tandem kalıp mühendisliği',
      'Yüksek aşınma dirençli D2 / toz metal zımba ve matrisler',
      'Hassas kılavuz kolon ve yaylı sıyırıcı sistemleri',
      'Pres denemesi ve ilk parça onay numunesi',
    ],
  },
  {
    id: 'cnc',
    code: 'SYS-03',
    title: 'Fason CNC Dik İşleme & Torna',
    shortTitle: 'Fason CNC',
    tolerance: '±0.01 mm',
    steel: 'Alüminyum 7075 / Paslanmaz / Çelik',
    leadTime: '3 - 10 İş Günü',
    summary:
      'Teknik resme ve STP/IGES 3D dataya birebir sadık kalınarak tekil prototip, aparat, fikstür ve seri fason CNC talaşlı imalat çözümleri.',
    specs: [
      'Yüksek devirli CNC dik işleme merkezlerinde hassas frezeleme',
      'Aparat, kontrol fikstürü ve makine yedek parça imalatı',
      'Mikrometre ve kumpas kontrollü kademeli kalite doğrulama',
      'İkitelli OSB içi hızlı numune ve acil parça teslimatı',
    ],
  },
  {
    id: 'revizyon',
    code: 'SYS-04',
    title: 'Kalıp Bakım, Revizyon & Onarım',
    shortTitle: 'Revizyon & Bakım',
    tolerance: '±0.01 mm',
    steel: 'Lazer Kaynak & Hassas Taşlama',
    leadTime: '1 - 5 İş Günü',
    summary:
      'Üretim hattındaki mevcut kalıplarınızın modifikasyonu, kırılan maça/zımba değişimi, yüzey yenileme ve acil arıza müdahaleleri.',
    specs: [
      'Üretim duruşlarını en aza indiren hızlı arıza teşhisi',
      'Kalıp içi parça revizyonu ve ek parça (insert) imalatı',
      'Soğutma kanalı temizliği ve mekanik aksam yenileme',
      'Yerinde teknik inceleme ve hızlı teslimat planlaması',
    ],
  },
];

const RFQ_MOLD_TYPES = [
  { id: 'Plastik Enjeksiyon Kalıbı', label: 'Plastik Enjeksiyon', code: 'INJ-MOLD' },
  { id: 'Sac Metal Kalıbı', label: 'Sac Metal', code: 'SHEET-DIE' },
  { id: 'Fason CNC İşleme', label: 'Fason CNC', code: 'CNC-MILL' },
];

const RFQ_QUANTITIES = [
  'Tekil Kalıp / Prototip',
  '1 - 50 Adet Fason',
  '50 - 500 Adet Seri',
  '500+ Seri Üretim',
];

const RFQ_DEADLINES = [
  { id: 'Standart Termin (2-4 Hafta)', label: 'Standart Termin', sub: '2-4 Hafta' },
  { id: 'Hızlı Termin (7-10 Gün)', label: 'Hızlı Termin', sub: '7-10 Gün' },
  { id: 'Acil / Ekspres', label: 'Acil / Ekspres', sub: 'Öncelikli Hat' },
];

const RFQ_MATERIALS = [
  '1.2344 / H13 Kalıp Çeliği',
  '1.2738 Plastik Kalıp Çeliği',
  '1.2379 (D2) Kesme Çeliği',
  'Alüminyum 7075-T6',
  'Paslanmaz / CK45',
  'Teknik Çizimde Belirtilecek',
];

export default function Demo04({ lead }) {
  const [showDemoBar, setShowDemoBar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCapId, setActiveCapId] = useState('plastik');

  // RFQ Configurator State
  const [moldType, setMoldType] = useState('Plastik Enjeksiyon Kalıbı');
  const [quantity, setQuantity] = useState('Tekil Kalıp / Prototip');
  const [deadline, setDeadline] = useState('Standart Termin (2-4 Hafta)');
  const [material, setMaterial] = useState('1.2344 / H13 Kalıp Çeliği');
  const [companyName, setCompanyName] = useState('');
  const [techNote, setTechNote] = useState('');

  const businessName = lead?.name || 'Soylu Kalıp Makina';
  const phoneDisplay = '0542 695 75 57';
  const phoneWa = '905426957557';
  const address =
    lead?.address ||
    'İkitelli OSB, Demirciler Sanayi Sitesi No:391, 34490 Başakşehir/İstanbul';

  const activeCap =
    CAPABILITIES.find((c) => c.id === activeCapId) || CAPABILITIES[0];

  const handleSelectCapabilityForRfq = (capTitle) => {
    if (capTitle.includes('Plastik')) setMoldType('Plastik Enjeksiyon Kalıbı');
    else if (capTitle.includes('Sac')) setMoldType('Sac Metal Kalıbı');
    else setMoldType('Fason CNC İşleme');

    const el = document.getElementById('teklif-formu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const buildWhatsAppRfqUrl = () => {
    const lines = [
      `Merhaba ${businessName}, web sitenizdeki teknik teklif yapılandırıcısı üzerinden ulaşıyorum.`,
      ``,
      `*TEKNİK TEKLİF TALEBİ (RFQ)*`,
      `• İş / Kalıp Türü: ${moldType}`,
      `• Adet / Seri: ${quantity}`,
      `• Termin Önceliği: ${deadline}`,
      `• Malzeme: ${material}`,
      companyName.trim() ? `• Firma / Yetkili: ${companyName.trim()}` : null,
      techNote.trim() ? `• Teknik Not: ${techNote.trim()}` : null,
      ``,
      `Teknik çizim (STP/DXF/PDF) paylaşımı ve fiyat teklifi için dönüşünüzü rica ederim.`,
    ].filter(Boolean);

    return `https://wa.me/${phoneWa}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const agencyWaUrl = `https://wa.me/905457880235?text=${encodeURIComponent(
    `Merhaba, ${businessName} için hazırlanan özel tasarım web sitesi demosu (7.500 TL Anahtar Teslim) hakkında bilgi almak istiyorum.`
  )}`;

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 font-sans selection:bg-[#EA580C] selection:text-white">
      {/* Dismissible Agency Demo Bar */}
      {showDemoBar && (
        <div className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur-md border-b border-orange-600/30 text-zinc-200 px-4 py-2.5">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#EA580C] animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-orange-400 hidden sm:inline">
                AJANS ÖNİZLEME
              </span>
              <span className="font-medium text-zinc-100">
                Özel Tasarım Demo: {businessName} ·{' '}
                <span className="text-orange-400 font-semibold">
                  Anahtar Teslim: 7.500 TL
                </span>
              </span>
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              <a
                href={agencyWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#EA580C] hover:bg-orange-500 text-white font-mono text-xs font-semibold px-3 py-1.5 rounded transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>0545 788 02 35</span>
              </a>
              <button
                type="button"
                onClick={() => setShowDemoBar(false)}
                aria-label="Demo çubuğunu kapat"
                className="p-1 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Industrial Blueprint Grid Background */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Main Navigation */}
      <header className="relative z-40 border-b border-zinc-800/80 bg-[#09090B]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-[#18181B] border border-zinc-700 group-hover:border-[#EA580C] flex items-center justify-center transition-colors">
              <Wrench className="w-5 h-5 text-[#EA580C]" />
            </div>
            <div>
              <div className="font-bold text-base sm:text-lg tracking-tight text-white leading-none">
                SOYLU KALIP MAKİNA
              </div>
              <div className="font-mono text-[10px] tracking-widest text-zinc-400 mt-1 uppercase">
                İKİTELLİ OSB · HASSAS KALIP & CNC
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400">
            <a href="#kabiliyetler" className="hover:text-white transition-colors">
              Kabiliyetler
            </a>
            <a href="#standartlar" className="hover:text-white transition-colors">
              Kalite & Tolerans
            </a>
            <a href="#teklif-formu" className="hover:text-white transition-colors">
              Teklif Oluştur (RFQ)
            </a>
            <a href="#iletisim" className="hover:text-white transition-colors">
              İletişim
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:+${phoneWa}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#18181B] border border-zinc-800 hover:border-zinc-700 text-zinc-200 font-mono text-xs transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#EA580C]" />
              <span>{phoneDisplay}</span>
            </a>
            <a
              href="#teklif-formu"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#EA580C] hover:bg-orange-500 text-white text-xs font-semibold tracking-wide transition-colors"
            >
              <span>TEKLİF AL</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menüyü aç/kapat"
            className="md:hidden p-2 rounded-lg bg-[#18181B] border border-zinc-800 text-zinc-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-800 bg-[#18181B] px-4 py-4 space-y-3">
            <a
              href="#kabiliyetler"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm text-zinc-300 hover:text-white"
            >
              Kabiliyetler
            </a>
            <a
              href="#standartlar"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm text-zinc-300 hover:text-white"
            >
              Kalite & Tolerans
            </a>
            <a
              href="#teklif-formu"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm text-zinc-300 hover:text-white"
            >
              Teklif Oluştur (RFQ)
            </a>
            <a
              href="#iletisim"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm text-zinc-300 hover:text-white"
            >
              İletişim
            </a>
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={`tel:+${phoneWa}`}
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-sm font-mono text-white"
              >
                <Phone className="w-4 h-4 text-[#EA580C]" />
                {phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10">
        {/* ASYMMETRIC BENTO GRID HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 lg:pt-12 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Primary Hero Bento Cell (Left - 8 Cols) */}
            <div className="lg:col-span-8 bg-[#18181B] border border-zinc-800 rounded-2xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-[#EA580C]/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />

              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 font-mono text-[11px] uppercase tracking-wider text-orange-400 mb-6">
                  <Activity className="w-3.5 h-3.5" />
                  <span>DEMİRCİLER SANAYİ SİTESİ NO:391 · İKİTELLİ OSB</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.08]">
                  Mikron Hassasiyetinde{' '}
                  <span className="text-[#EA580C]">Kalıp İmalatı</span> &amp; Fason CNC
                </h1>

                <p className="mt-5 text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
                  Soylu Kalıp Makina olarak plastik enjeksiyon kalıpları, sac metal
                  progresif kalıplar ve yüksek hassasiyetli fason CNC işleme
                  projelerinizi ±0.01 mm tolerans disipliniyle üretiyoruz.
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#teklif-formu"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#EA580C] hover:bg-orange-500 text-white font-semibold text-sm transition-all shadow-lg shadow-orange-950/40"
                  >
                    <span>Teknik Teklif Oluştur (RFQ)</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://wa.me/${phoneWa}?text=${encodeURIComponent(
                      `Merhaba ${businessName}, kalıp/CNC üretimi için teknik çizim paylaşmak istiyorum.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-100 font-medium text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#EA580C]" />
                    <span>WhatsApp Teknik Destek</span>
                  </a>
                </div>

                <div className="flex items-center gap-4 font-mono text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#EA580C]" />
                    ISO 2768-f
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#EA580C]" />
                    STP / IGES / DXF
                  </span>
                </div>
              </div>
            </div>

            {/* Right Asymmetric Bento Stack (4 Cols) */}
            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {/* Tolerance & Precision Spec Card */}
              <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    İŞLEME TOLERANSI
                  </span>
                  <span className="px-2 py-0.5 rounded bg-orange-600/15 border border-orange-600/30 font-mono text-[10px] text-orange-400">
                    MİKRON STANDART
                  </span>
                </div>

                <div className="my-5">
                  <div className="font-mono text-4xl sm:text-5xl font-bold tracking-tighter text-white">
                    ±0.01<span className="text-[#EA580C] text-2xl ml-1">mm</span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    Her kalıp ve fason parçada mikrometre doğrulaması ve yüksek yüzey
                    kalitesi garantisi.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-4 border-t border-zinc-800/80 font-mono text-xs">
                  <div>
                    <div className="text-zinc-500 text-[10px]">GOOGLE PUANI</div>
                    <div className="text-white font-semibold flex items-center gap-1 mt-0.5">
                      <Star className="w-3.5 h-3.5 text-[#EA580C] fill-[#EA580C]" />
                      5.0 <span className="text-zinc-500 font-normal">(1 yorum)</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-zinc-500 text-[10px]">ÖN İNCELEME</div>
                    <div className="text-white font-semibold mt-0.5">2 Saat Dönüş</div>
                  </div>
                </div>
              </div>

              {/* Quick Production & Location Bento Card */}
              <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    ÜRETİM KAPSAMI
                  </span>
                  <Layers className="w-4 h-4 text-[#EA580C]" />
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-zinc-900/90 border border-zinc-800/90">
                    <span className="text-xs font-medium text-zinc-200">
                      Plastik Enjeksiyon Kalıbı
                    </span>
                    <span className="font-mono text-[10px] text-orange-400">
                      1.2344 / 1.2738
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-zinc-900/90 border border-zinc-800/90">
                    <span className="text-xs font-medium text-zinc-200">
                      Sac Metal Progresif Kalıp
                    </span>
                    <span className="font-mono text-[10px] text-orange-400">
                      1.2379 (D2)
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-zinc-900/90 border border-zinc-800/90">
                    <span className="text-xs font-medium text-zinc-200">
                      Fason CNC Dik İşleme
                    </span>
                    <span className="font-mono text-[10px] text-orange-400">
                      SERİ / PROTOTİP
                    </span>
                  </div>
                </div>

                <a
                  href={`tel:+${phoneWa}`}
                  className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-300 hover:text-white group"
                >
                  <span className="font-mono">Hızlı Hat: {phoneDisplay}</span>
                  <ChevronRight className="w-4 h-4 text-[#EA580C] group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE CAPABILITIES & ENGINEERING SPECS */}
        <section
          id="kabiliyetler"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-zinc-800/70"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#EA580C] mb-2">
                // TEKNİK KABİLİYETLER
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Mühendislikten Seri Üretime Kalıp Çözümleri
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md">
              İkitelli OSB’deki atölyemizde projenizin tolerans, çelik sertliği ve
              çevrim ömrü gereksinimlerine göre üretim yapıyoruz.
            </p>
          </div>

          {/* Interactive Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6">
            {CAPABILITIES.map((cap) => {
              const isActive = cap.id === activeCapId;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveCapId(cap.id)}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    isActive
                      ? 'bg-[#18181B] border-[#EA580C] shadow-lg shadow-orange-950/20'
                      : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`font-mono text-[10px] tracking-wider ${
                        isActive ? 'text-[#EA580C]' : 'text-zinc-500'
                      }`}
                    >
                      {cap.code}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">
                      {cap.tolerance}
                    </span>
                  </div>
                  <div
                    className={`text-sm font-semibold ${
                      isActive ? 'text-white' : 'text-zinc-300'
                    }`}
                  >
                    {cap.shortTitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Capability Detail Bento */}
          <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-orange-400 bg-orange-600/10 border border-orange-600/20 px-3 py-1 rounded">
                <span>{activeCap.code}</span>
                <span>·</span>
                <span>AKTİF SPEK</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {activeCap.title}
              </h3>

              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                {activeCap.summary}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {activeCap.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-zinc-950/70 border border-zinc-800 rounded-xl p-6 space-y-4">
              <div className="font-mono text-xs text-zinc-400 uppercase tracking-wider pb-3 border-b border-zinc-800">
                TEKNİK PARAMETRE ÖZETİ
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">TOLERANS ARALIĞI</span>
                  <span className="text-white font-semibold">{activeCap.tolerance}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">MALZEME / ÇELİK</span>
                  <span className="text-orange-400 font-semibold text-right">
                    {activeCap.steel}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">ORTALAMA TERMİN</span>
                  <span className="text-white font-semibold">{activeCap.leadTime}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => handleSelectCapabilityForRfq(activeCap.title)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#EA580C] hover:bg-orange-500 text-white font-semibold text-xs sm:text-sm transition-colors"
                >
                  <span>Bu Kategori İçin Teklif Oluştur</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* BENTO TRUST & QUALITY STANDARDS */}
        <section
          id="standartlar"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5 text-[#EA580C]" />
              </div>
              <div className="font-mono text-[11px] text-zinc-500 mb-1">
                KALİTE GÜVENCESİ
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Sıfır Hata &amp; Ölçü Kontrolü
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Üretilen her kalıp çekirdeği ve fason parça, teslimat öncesinde kritik
                ölçü noktalarından geçerek teknik resme uygunluk onayı alır.
              </p>
            </div>

            <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center mb-4">
                <Clock className="w-5 h-5 text-[#EA580C]" />
              </div>
              <div className="font-mono text-[11px] text-zinc-500 mb-1">
                TERMİN DİSİPLİNİ
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Planlı Üretim &amp; Hızlı Teslimat
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Üretim hattınızın durmaması için verdiğimiz termin tarihine sadık kalır,
                süreç boyunca aşama bilgisini şeffaf biçimde paylaşırız.
              </p>
            </div>

            <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center mb-4">
                <Award className="w-5 h-5 text-[#EA580C]" />
              </div>
              <div className="font-mono text-[11px] text-zinc-500 mb-1">
                DOĞRULANMIŞ MEMNUNİYET
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                5.0 ★ Google Puanı (1 Yorum)
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                İkitelli OSB Demirciler Sanayi Sitesi’nde iş ortaklarımızla uzun soluklu,
                güvene dayalı B2B tedarik ilişkileri kuruyoruz.
              </p>
            </div>
          </div>
        </section>

        {/* INTERACTIVE B2B RFQ CONFIGURATOR */}
        <section
          id="teklif-formu"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-zinc-800/70"
        >
          <div className="mb-8">
            <div className="font-mono text-xs uppercase tracking-widest text-[#EA580C] mb-2">
              // B2B TEKNİK TEKLİF YAPILANDIRICI
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Projeniz İçin Hızlı RFQ Oluşturun
            </h2>
            <p className="text-sm text-zinc-400 mt-2 max-w-2xl">
              Kalıp türünü, üretim adedini ve termin önceliğinizi seçin; oluşan teknik
              özeti tek tıkla WhatsApp üzerinden mühendislik ekibimize iletin.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Configurator Controls (7 Cols) */}
            <div className="lg:col-span-7 bg-[#18181B] border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
              {/* Step 1: Kalıp / İş Türü */}
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-3">
                  01. Kalıp / İmalat Türü
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {RFQ_MOLD_TYPES.map((item) => {
                    const selected = moldType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMoldType(item.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all ${
                          selected
                            ? 'bg-orange-600/15 border-[#EA580C] text-white'
                            : 'bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        <div className="font-mono text-[10px] text-orange-400 mb-1">
                          {item.code}
                        </div>
                        <div className="text-sm font-semibold">{item.label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Adet / Seri */}
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-3">
                  02. Üretim Adedi / Seri Durumu
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {RFQ_QUANTITIES.map((qty) => {
                    const selected = quantity === qty;
                    return (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => setQuantity(qty)}
                        className={`py-2.5 px-3.5 rounded-xl border text-xs sm:text-sm font-medium text-left transition-all ${
                          selected
                            ? 'bg-orange-600/15 border-[#EA580C] text-white'
                            : 'bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        {qty}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Termin Önceliği */}
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-3">
                  03. Termin Önceliği
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {RFQ_DEADLINES.map((dl) => {
                    const selected = deadline === dl.id;
                    return (
                      <button
                        key={dl.id}
                        type="button"
                        onClick={() => setDeadline(dl.id)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          selected
                            ? 'bg-orange-600/15 border-[#EA580C] text-white'
                            : 'bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        <div className="text-xs sm:text-sm font-semibold">{dl.label}</div>
                        <div className="font-mono text-[11px] text-zinc-400 mt-0.5">
                          {dl.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Malzeme & Opsiyonel Bilgiler */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="rfq-material"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    04. Çelik / Malzeme
                  </label>
                  <select
                    id="rfq-material"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full rounded-xl bg-zinc-900 border border-zinc-800 focus:border-[#EA580C] focus:outline-none px-3.5 py-2.5 text-sm text-zinc-100"
                  >
                    {RFQ_MATERIALS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rfq-company"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Firma / Yetkili (Opsiyonel)
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Örn: Yılmaz Otomotiv / Ahmet Bey"
                    className="w-full rounded-xl bg-zinc-900 border border-zinc-800 focus:border-[#EA580C] focus:outline-none px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="rfq-note"
                  className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Teknik Not / Parça Ölçüsü (Opsiyonel)
                </label>
                <textarea
                  id="rfq-note"
                  rows={2}
                  value={techNote}
                  onChange={(e) => setTechNote(e.target.value)}
                  placeholder="Örn: 2 gözlü sıcak yolluk, STP datası hazır, tolerans ±0.01mm..."
                  className="w-full rounded-xl bg-zinc-900 border border-zinc-800 focus:border-[#EA580C] focus:outline-none px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 resize-none"
                />
              </div>
            </div>

            {/* Right Live RFQ Summary Ticket (5 Cols) */}
            <div className="lg:col-span-5 bg-[#18181B] border border-zinc-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                  <div>
                    <div className="font-mono text-[11px] text-[#EA580C] uppercase tracking-widest">
                      CANLI TEKNİK ÖZET
                    </div>
                    <h3 className="text-lg font-bold text-white mt-0.5">
                      Teklif Talep Fişi
                    </h3>
                  </div>
                  <Zap className="w-5 h-5 text-[#EA580C]" />
                </div>

                <div className="mt-5 space-y-3.5 font-mono text-xs">
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800/90 flex justify-between gap-2">
                    <span className="text-zinc-500">KATEGORİ:</span>
                    <span className="text-white font-semibold text-right">{moldType}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800/90 flex justify-between gap-2">
                    <span className="text-zinc-500">ADET / SERİ:</span>
                    <span className="text-white font-semibold text-right">{quantity}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800/90 flex justify-between gap-2">
                    <span className="text-zinc-500">TERMİN:</span>
                    <span className="text-orange-400 font-semibold text-right">
                      {deadline}
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800/90 flex justify-between gap-2">
                    <span className="text-zinc-500">MALZEME:</span>
                    <span className="text-white font-semibold text-right">{material}</span>
                  </div>
                  {companyName.trim() && (
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800/90 flex justify-between gap-2">
                      <span className="text-zinc-500">FİRMA:</span>
                      <span className="text-zinc-200 text-right">{companyName.trim()}</span>
                    </div>
                  )}
                </div>

                <div className="mt-5 p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-400 leading-relaxed">
                  WhatsApp penceresi açıldığında{' '}
                  <span className="text-zinc-200 font-medium">
                    STP, IGES, DXF veya PDF
                  </span>{' '}
                  teknik çiziminizi doğrudan sohbet üzerinden ekleyebilirsiniz.
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-800 space-y-3">
                <a
                  href={buildWhatsAppRfqUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-5 rounded-xl bg-[#EA580C] hover:bg-orange-500 text-white font-bold text-sm transition-colors shadow-lg shadow-orange-950/40"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp’a Teknik Özetle Gönder</span>
                </a>
                <a
                  href={`tel:+${phoneWa}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-mono text-xs transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#EA580C]" />
                  <span>Doğrudan Ara: {phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT & LOCATION FOOTER */}
        <footer
          id="iletisim"
          className="border-t border-zinc-800 bg-zinc-950/80 py-14"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#18181B] border border-zinc-800 flex items-center justify-center">
                    <Wrench className="w-4 h-4 text-[#EA580C]" />
                  </div>
                  <div className="font-bold text-lg text-white tracking-tight">
                    {businessName}
                  </div>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
                  Plastik enjeksiyon kalıpları, sac metal progresif kalıplar ve fason CNC
                  işleme çözümleriyle İkitelli OSB’den Türkiye sanayisine hassas üretim.
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#18181B] border border-zinc-800 font-mono text-xs text-zinc-300">
                  <Star className="w-3.5 h-3.5 text-[#EA580C] fill-[#EA580C]" />
                  <span>Google Değerlendirmesi: 5.0 ★ (1 yorum)</span>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  ATÖLYE ADRESİ
                </div>
                <div className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-1" />
                  <span>{address}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-mono text-zinc-400 pt-1">
                  <Clock className="w-4 h-4 text-zinc-500" />
                  <span>Pazartesi - Cumartesi: 08:30 - 18:30</span>
                </div>
              </div>

              <div className="lg:col-span-3 space-y-3">
                <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  DOĞRUDAN İLETİŞİM
                </div>
                <a
                  href={`tel:+${phoneWa}`}
                  className="flex items-center gap-2.5 text-base font-mono font-semibold text-white hover:text-[#EA580C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#EA580C]" />
                  <span>{phoneDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${phoneWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#18181B] border border-zinc-800 hover:border-[#EA580C] text-xs font-semibold text-zinc-200 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#EA580C]" />
                  <span>WhatsApp Hattı</span>
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
              <span>© {new Date().getFullYear()} {businessName} · Tüm Hakları Saklıdır.</span>
              <span>İKİTELLİ OSB · BAŞAKŞEHİR / İSTANBUL</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
