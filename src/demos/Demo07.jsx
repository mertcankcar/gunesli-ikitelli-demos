import React, { useState, useMemo } from 'react';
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
  Scale,
  Zap,
} from 'lucide-react';

const BIZ_NAME = 'Diyetisyen Ezgi Şen Beslenme ve Danışmanlık Merkezi';
const BIZ_PHONE_DISPLAY = '0541 190 17 86';
const BIZ_WA_NUMBER = '905411901786';
const BIZ_ADDRESS = 'Güneşli, Üsküp Cd 1253. Sok, 34212 Bağcılar/İstanbul';
const AGENCY_PHONE_DISPLAY = '0545 788 02 35';
const AGENCY_WA_NUMBER = '905457880235';

const PROGRAMS = [
  {
    id: 'kilo-yonetimi',
    category: 'yuz-yuze',
    badge: 'En Çok Tercih Edilen',
    mode: 'Yüz Yüze & Online',
    title: 'Sürdürülebilir Kilo Yönetimi',
    desc: 'Aç kalmadan, yasaklarla boğuşmadan metabolizma hızınıza ve günlük rutininize uygun esnek beslenme planları.',
    highlights: ['Kişiye özel haftalık liste', 'Öğün alternatifi rehberi', 'Haftalık kontrol & revizyon'],
  },
  {
    id: 'online-diyet',
    category: 'online',
    badge: 'Türkiye Geneli',
    mode: 'Online Takip',
    title: 'Online Diyet & Yakın Takip',
    desc: 'Yoğun iş temposuna veya şehir dışı yaşama uygun; görüntülü ön görüşme ve WhatsApp üzerinden günlük motivasyon desteği.',
    highlights: ['Görüntülü değerlendirme', 'WhatsApp öğün takibi', 'Esnek seyahat & ofis menüleri'],
  },
  {
    id: 'klinik-beslenme',
    category: 'ozel',
    badge: 'Tıbbi Beslenme',
    mode: 'Yüz Yüze & Online',
    title: 'İnsülin Direnci, PCOS & Tiroid',
    desc: 'Kan tahlilleriniz ve hekim tanılarınız doğrultusunda kan şekerini dengeleyen, inflamasyonu azaltan bilimsel protokoller.',
    highlights: ['Kan tahlili analizi', 'Glisemik denge planlaması', 'Sürdürülebilir hormon desteği'],
  },
  {
    id: 'gebelik-emzirme',
    category: 'ozel',
    badge: 'Anne & Bebek',
    mode: 'Yüz Yüze & Online',
    title: 'Gebelik & Emzirme Beslenmesi',
    desc: 'Hem annenin sağlıklı kilo kontrolünü hem de bebeğin gelişimini destekleyen, trimester bazlı dengeli beslenme danışmanlığı.',
    highlights: ['Trimester bazlı plan', 'Süt kalitesini destekleyen içerik', 'Doğum sonrası toparlanma'],
  },
  {
    id: 'sporcu-beslenmesi',
    category: 'yuz-yuze',
    badge: 'Performans',
    mode: 'Yüz Yüze (Güneşli)',
    title: 'Vücut Kompozisyonu & Kas Kazanımı',
    desc: 'Antrenman yoğunluğunuza göre makro besin dengesi, yağ oranını düşürürken kas kütlesini koruyan stratejik planlar.',
    highlights: ['Antrenman öncesi/sonrası', 'Protein & enerji optimizasyonu', 'Bölgesel ölçüm takibi'],
  },
  {
    id: 'vucut-analizi',
    category: 'yuz-yuze',
    badge: 'Klinik Ölçüm',
    mode: 'Yüz Yüze (Güneşli)',
    title: 'Detaylı Vücut Analizi & Metabolik Yol Haritası',
    desc: 'Güneşli merkezimizde profesyonel vücut analizi ile yağ, kas, sıvı oranı ve bazal metabolizma hızınızın net tespiti.',
    highlights: ['Kas & yağ dağılım raporu', 'Bazal metabolizma analizi', 'Aylık ilerleme grafiği'],
  },
];

const REVIEWS = [
  {
    name: 'Merve K.',
    tag: 'Yüz Yüze Danışan · Güneşli',
    rating: 5,
    text: 'Ezgi Hanım sayesinde diyet kelimesinden korkmayı bıraktım. Güneşli kliniğinde her görüşmede güler yüzle karşılanmak ve 4 ayda hiç aç kalmadan 11 kilo vermek harika bir deneyimdi.',
  },
  {
    name: 'Burak T.',
    tag: 'Online Diyet Danışanı',
    rating: 5,
    text: 'İş seyahatlerim yüzünden düzenli beslenemiyordum. Online programda dışarıda yemek yerken bile ne seçeceğimi tek tek planladık. İnsülin direncim tamamen normale döndü.',
  },
  {
    name: 'Selin A.',
    tag: 'Gebelik Sonrası Beslenme',
    rating: 5,
    text: 'Emzirme döneminde sütüm azalır diye çok endişeliydim. Ezgi Hanım öyle dengeli bir liste hazırladı ki hem enerjim arttı hem de doğum kilolarımdan sağlıklı şekilde kurtuldum.',
  },
];

const GOALS = [
  'Sağlıklı Kilo Verme',
  'Kilo Alma & Kas Gelişimi',
  'İnsülin Direnci / Klinik Beslenme',
  'Gebelik & Emzirme Dönemi',
  'Form Koruma & Enerji',
];

export default function Demo07({ lead }) {
  const [showAgencyBar, setShowAgencyBar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  // VKİ Calculator State
  const [heightCm, setHeightCm] = useState(168);
  const [weightKg, setWeightKg] = useState(69);
  const [selectedGoal, setSelectedGoal] = useState(GOALS[0]);
  const [consultMode, setConsultMode] = useState('Yüz Yüze (Güneşli Klinik)');

  // Quick Appointment Form State
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formMode, setFormMode] = useState('Yüz Yüze (Güneşli)');
  const [formNote, setFormNote] = useState('');

  const businessTitle = lead?.name || BIZ_NAME;

  const vkiData = useMemo(() => {
    const hMeters = Math.max(heightCm, 120) / 100;
    const raw = weightKg / (hMeters * hMeters);
    const vki = Number(raw.toFixed(1));
    const minIdeal = Math.round(18.5 * hMeters * hMeters);
    const maxIdeal = Math.round(24.9 * hMeters * hMeters);

    let category = 'Normal Aralık';
    let badgeClass = 'bg-emerald-100 text-emerald-900 border-emerald-300';
    let barColor = 'bg-[#65A30D]';
    let recommendation =
      'Metabolik dengenizi koruyacak, enerjinizi yükseltecek ve vücut kompozisyonunuzu güçlendirecek dengeli bir program uygundur.';
    let markerPercent = 45;

    if (vki < 18.5) {
      category = 'Zayıf (Düşük VKİ)';
      badgeClass = 'bg-sky-100 text-sky-900 border-sky-300';
      barColor = 'bg-sky-500';
      recommendation =
        'Sağlıklı kas kütlesi artışı, mikro besin desteği ve iştah dostu yüksek besin yoğunluklu Sağlıklı Kilo Alma Programı önerilir.';
      markerPercent = Math.max(8, Math.min(22, (vki / 40) * 100));
    } else if (vki < 25) {
      category = 'Normal (Sağlıklı Aralık)';
      badgeClass = 'bg-lime-100 text-[#14532D] border-lime-300';
      barColor = 'bg-[#65A30D]';
      recommendation =
        'Kilonuz sağlıklı aralıkta. Yağ-kas oranını optimize etmek ve kalıcı alışkanlıklar oturtmak için Form Koruma & Metabolik Denge Programı önerilir.';
      markerPercent = Math.max(26, Math.min(52, ((vki - 15) / 25) * 100));
    } else if (vki < 30) {
      category = 'Fazla Kilolu';
      badgeClass = 'bg-amber-100 text-amber-950 border-amber-300';
      barColor = 'bg-amber-500';
      recommendation =
        'Açlık krizi yaşamadan yağ yakımını hızlandıran, insülin yanıtını dengeleyen Sürdürülebilir Kilo Yönetimi Programı önerilir.';
      markerPercent = Math.max(55, Math.min(76, ((vki - 15) / 25) * 100));
    } else {
      category = 'Obezite Sınırı (Klinik Takip)';
      badgeClass = 'bg-rose-100 text-rose-900 border-rose-300';
      barColor = 'bg-rose-500';
      recommendation =
        'Kan tahlilleri eşliğinde metabolik yükü azaltan, eklem ve kalp sağlığını koruyan Klinik Tıbbi Beslenme & Yakın Takip Programı önerilir.';
      markerPercent = Math.max(79, Math.min(95, ((vki - 15) / 25) * 100));
    }

    return {
      vki,
      category,
      badgeClass,
      barColor,
      recommendation,
      minIdeal,
      maxIdeal,
      markerPercent,
    };
  }, [heightCm, weightKg]);

  const filteredPrograms = useMemo(() => {
    if (activeFilter === 'all') return PROGRAMS;
    return PROGRAMS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const openWhatsApp = (message) => {
    const url = `https://wa.me/${BIZ_WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleVkiWhatsApp = () => {
    const msg = `Merhaba Dyt. Ezgi Şen, web sitenizdeki VKİ Hesaplayıcı üzerinden sonucumu paylaşıyorum:\n• Boy: ${heightCm} cm\n• Kilo: ${weightKg} kg\n• VKİ: ${vkiData.vki} (${vkiData.category})\n• Hedefim: ${selectedGoal}\n• Tercihim: ${consultMode}\nÖn görüşme ve uygun program hakkında bilgi alabilir miyim?`;
    openWhatsApp(msg);
  };

  const handleQuickFormSubmit = (e) => {
    e.preventDefault();
    const msg = `Merhaba Dyt. Ezgi Şen, randevu ve ön görüşme talebim var:\n• Ad Soyad: ${formName || 'Belirtilmedi'}\n• Telefon: ${formPhone || 'Belirtilmedi'}\n• Görüşme Tercihi: ${formMode}\n• Not: ${formNote || 'Uygun saatler hakkında bilgi almak istiyorum.'}`;
    openWhatsApp(msg);
  };

  const agencyWaUrl = `https://wa.me/${AGENCY_WA_NUMBER}?text=${encodeURIComponent(
    `Merhaba, "${businessTitle}" için hazırlanan 7.500 TL Anahtar Teslim özel tasarım demo hakkında bilgi almak istiyorum.`
  )}`;

  return (
    <div className="min-h-screen bg-[#F4FBF7] text-[#14532D] selection:bg-[#65A30D]/20 selection:text-[#14532D] font-sans antialiased">
      {/* Dismissible Agency Demo Bar */}
      {showAgencyBar && (
        <div className="sticky top-0 z-50 bg-[#14532D] text-[#F4FBF7] border-b border-lime-400/20 px-4 py-2.5 shadow-md">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-medium">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#84CC16] animate-pulse" />
              <span>
                Özel Tasarım Demo: <strong className="font-semibold text-white">{businessTitle}</strong> ·{' '}
                <span className="text-lime-300 font-semibold">Anahtar Teslim: 7.500 TL</span>
              </span>
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <a
                href={agencyWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#65A30D] hover:bg-[#84CC16] text-white font-semibold px-3.5 py-1 text-xs transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{AGENCY_PHONE_DISPLAY}</span>
              </a>
              <button
                type="button"
                onClick={() => setShowAgencyBar(false)}
                aria-label="Demo bilgisini kapat"
                className="p-1 rounded-full hover:bg-white/10 text-emerald-200 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation */}
      <header className="sticky top-0 z-40 bg-[#F4FBF7]/90 backdrop-blur-md border-b border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-[#14532D] text-[#84CC16] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66l.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
              </svg>
            </div>
            <div>
              <div className="text-base sm:text-lg font-bold tracking-tight text-[#14532D] leading-tight">
                Dyt. Ezgi Şen
              </div>
              <div className="text-[11px] sm:text-xs font-medium text-emerald-700/80">
                Beslenme & Danışmanlık Merkezi
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-emerald-900/80">
            <a href="#vki-hesaplayici" className="hover:text-[#14532D] transition-colors">
              VKİ Hesaplayıcı
            </a>
            <a href="#programlar" className="hover:text-[#14532D] transition-colors">
              Diyet Programları
            </a>
            <a href="#yorumlar" className="hover:text-[#14532D] transition-colors">
              Danışan Yorumları
            </a>
            <a href="#iletisim" className="hover:text-[#14532D] transition-colors">
              Güneşli Klinik
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:+905411901786`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#65A30D] px-3 py-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{BIZ_PHONE_DISPLAY}</span>
            </a>
            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  'Merhaba Dyt. Ezgi Şen, beslenme danışmanlığı ve randevu saatleri hakkında bilgi almak istiyorum.'
                )
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#14532D] hover:bg-[#166534] text-white text-sm font-semibold px-5 py-2.5 shadow-sm transition-all hover:shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-[#84CC16]" />
              <span>Randevu Al</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menüyü aç"
            className="md:hidden p-2 rounded-xl bg-white border border-emerald-900/10 text-[#14532D]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-emerald-900/10 px-4 py-4 space-y-3">
            <a
              href="#vki-hesaplayici"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#14532D]"
            >
              VKİ & Program Hesaplayıcı
            </a>
            <a
              href="#programlar"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#14532D]"
            >
              Diyet Programları
            </a>
            <a
              href="#yorumlar"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#14532D]"
            >
              Danışan Yorumları (4.9★)
            </a>
            <a
              href="#iletisim"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#14532D]"
            >
              İletişim & Konum
            </a>
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() =>
                  openWhatsApp('Merhaba Dyt. Ezgi Şen, ön görüşme için randevu almak istiyorum.')
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#14532D] text-white font-semibold py-3 text-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#84CC16]" />
                WhatsApp ile Randevu Al
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16 sm:space-y-24">
        {/* HERO BENTO GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Primary Hero Card */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-3xl bg-white border border-emerald-900/10 p-7 sm:p-10 lg:p-12 shadow-[0_12px_40px_-15px_rgba(20,83,45,0.1)] flex flex-col justify-between">
            {/* Subtle Botanical Ambient Glow */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#DCFCE7] blur-3xl opacity-80"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 -left-16 w-56 h-56 rounded-full bg-lime-100 blur-3xl opacity-70"
              aria-hidden="true"
            />

            <div className="relative space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-[#ECFDF5] border border-emerald-200 px-3.5 py-1.5 text-xs font-semibold text-[#14532D]">
                <Star className="w-3.5 h-3.5 fill-[#65A30D] text-[#65A30D]" />
                <span>4.9★ Google Puanı (75 Yorum)</span>
                <span className="text-emerald-400">•</span>
                <span>Güneşli, Bağcılar</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#14532D] leading-[1.12]">
                Kısıtlayıcı Listeler Değil,{' '}
                <span className="text-[#65A30D]">Sürdürülebilir</span> Sağlıklı Yaşam.
              </h1>

              <p className="text-base sm:text-lg text-emerald-900/75 leading-relaxed max-w-2xl">
                Diyetisyen Ezgi Şen Beslenme ve Danışmanlık Merkezi&apos;nde; Güneşli kliniğimizde yüz yüze vücut
                analizi ve Türkiye geneli online takip ile metabolizmanıza, kan değerlerinize ve yaşam temponuza
                özel bilimsel beslenme planları hazırlıyoruz.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp(
                      'Merhaba Dyt. Ezgi Şen, yüz yüze veya online beslenme danışmanlığı için ön görüşme talep ediyorum.'
                    )
                  }
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#14532D] hover:bg-[#166534] text-white font-semibold px-6 py-4 text-sm sm:text-base shadow-md hover:shadow-lg transition-all"
                >
                  <MessageCircle className="w-5 h-5 text-[#84CC16]" />
                  <span>WhatsApp Ön Görüşme</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#vki-hesaplayici"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#ECFDF5] hover:bg-emerald-100 border border-emerald-200 text-[#14532D] font-semibold px-6 py-4 text-sm sm:text-base transition-colors"
                >
                  <Scale className="w-4 h-4 text-[#65A30D]" />
                  <span>VKİ & Hedef Hesapla</span>
                </a>
              </div>
            </div>

            <div className="relative mt-8 pt-6 border-t border-emerald-900/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-emerald-800/80 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#65A30D]" />
                Kişiye Özel Esnek Listeler
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#65A30D]" />
                Haftalık Birebir Kontrol
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#65A30D]" />
                Kan Tahlili Odaklı Yaklaşım
              </span>
            </div>
          </div>

          {/* Right Botanical Bento Column */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {/* Dark Botanical Feature Card */}
            <div className="rounded-3xl bg-[#14532D] text-white p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-lg">
              <div
                className="pointer-events-none absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-[#65A30D]/25 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-lime-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Klinik & Online Danışmanlık</span>
                </div>
                <h2 className="text-2xl font-bold leading-snug">
                  Güneşli Merkezimizde Yüz Yüze Ölçüm veya Evinizden Online Takip
                </h2>
                <p className="text-sm text-emerald-100/85 leading-relaxed">
                  Üsküp Caddesi üzerindeki merkezimizde detaylı vücut analizi ile başlayabilir, yoğun haftalarda
                  görüşmelerinizi online sürdürebilirsiniz.
                </p>
              </div>
              <div className="relative mt-6 pt-5 border-t border-white/15 flex items-center justify-between text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1.5 text-emerald-100">
                  <MapPin className="w-4 h-4 text-[#84CC16]" />
                  Güneşli, Üsküp Cd.
                </span>
                <a
                  href={`tel:+905411901786`}
                  className="font-semibold text-lime-300 hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  <span>{BIZ_PHONE_DISPLAY}</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Bottom 2 Mini Bento Cards */}
            <div className="grid grid-cols-2 gap-5 sm:col-span-2 lg:col-span-1">
              <div className="rounded-3xl bg-white border border-emerald-900/10 p-6 flex flex-col justify-between shadow-sm">
                <div className="w-10 h-10 rounded-2xl bg-lime-100 text-[#65A30D] flex items-center justify-center mb-3">
                  <Star className="w-5 h-5 fill-[#65A30D]" />
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-[#14532D] tabular-nums">4.9★</div>
                  <div className="text-xs font-medium text-emerald-800/75 mt-1">
                    75 Doğrulanmış Google Danışan Yorumu
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-[#ECFDF5] border border-emerald-200 p-6 flex flex-col justify-between shadow-sm">
                <div className="w-10 h-10 rounded-2xl bg-[#14532D] text-[#84CC16] flex items-center justify-center mb-3">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-[#14532D] leading-tight">
                    Bilimsel &amp; Kalıcı
                  </div>
                  <div className="text-xs font-medium text-emerald-800/80 mt-1">
                    Yasaksız, kanıta dayalı beslenme protokolleri
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE VKİ & HEDEF PROGRAM HESAPLAYICI */}
        <section id="vki-hesaplayici" className="scroll-mt-24">
          <div className="rounded-3xl bg-white border border-emerald-900/10 p-6 sm:p-10 lg:p-12 shadow-[0_16px_50px_-20px_rgba(20,83,45,0.12)]">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 pb-6 border-b border-emerald-900/10">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-100 text-[#14532D] px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  <Scale className="w-3.5 h-3.5 text-[#65A30D]" />
                  İnteraktif Analiz Aracı
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14532D]">
                  VKİ (Vücut Kitle İndeksi) &amp; Hedef Program Hesaplayıcı
                </h2>
                <p className="text-sm sm:text-base text-emerald-900/75 max-w-2xl">
                  Boy ve kilonuzu girerek anlık VKİ değerinizi, ideal kilo aralığınızı ve size en uygun beslenme
                  programını öğrenin; tek tıkla Dyt. Ezgi Şen ile ön görüşmeye aktarın.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Controls */}
              <div className="lg:col-span-7 space-y-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Height */}
                  <div className="rounded-3xl bg-[#F4FBF7] border border-emerald-900/10 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="height-range" className="text-sm font-bold text-[#14532D]">
                        Boyunuz (cm)
                      </label>
                      <div className="flex items-center gap-1 bg-white border border-emerald-200 rounded-xl px-2.5 py-1">
                        <input
                          type="number"
                          min={120}
                          max={220}
                          value={heightCm}
                          onChange={(e) => setHeightCm(Number(e.target.value) || 120)}
                          aria-label="Boy (cm)"
                          className="w-12 text-right font-bold text-[#14532D] bg-transparent focus:outline-none tabular-nums text-sm"
                        />
                        <span className="text-xs text-emerald-700 font-medium">cm</span>
                      </div>
                    </div>
                    <input
                      id="height-range"
                      type="range"
                      min={140}
                      max={210}
                      value={heightCm}
                      onChange={(e) => setHeightCm(Number(e.target.value))}
                      className="w-full accent-[#65A30D] cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-emerald-700/70 font-medium">
                      <span>140 cm</span>
                      <span>175 cm</span>
                      <span>210 cm</span>
                    </div>
                  </div>

                  {/* Weight */}
                  <div className="rounded-3xl bg-[#F4FBF7] border border-emerald-900/10 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="weight-range" className="text-sm font-bold text-[#14532D]">
                        Kilonuz (kg)
                      </label>
                      <div className="flex items-center gap-1 bg-white border border-emerald-200 rounded-xl px-2.5 py-1">
                        <input
                          type="number"
                          min={35}
                          max={180}
                          value={weightKg}
                          onChange={(e) => setWeightKg(Number(e.target.value) || 35)}
                          aria-label="Kilo (kg)"
                          className="w-12 text-right font-bold text-[#14532D] bg-transparent focus:outline-none tabular-nums text-sm"
                        />
                        <span className="text-xs text-emerald-700 font-medium">kg</span>
                      </div>
                    </div>
                    <input
                      id="weight-range"
                      type="range"
                      min={40}
                      max={150}
                      value={weightKg}
                      onChange={(e) => setWeightKg(Number(e.target.value))}
                      className="w-full accent-[#65A30D] cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-emerald-700/70 font-medium">
                      <span>40 kg</span>
                      <span>95 kg</span>
                      <span>150 kg</span>
                    </div>
                  </div>
                </div>

                {/* Goal Selection */}
                <div className="space-y-3">
                  <div className="text-sm font-bold text-[#14532D]">Öncelikli Hedefiniz</div>
                  <div className="flex flex-wrap gap-2">
                    {GOALS.map((goal) => {
                      const active = selectedGoal === goal;
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => setSelectedGoal(goal)}
                          className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all border ${
                            active
                              ? 'bg-[#14532D] text-white border-[#14532D] shadow-sm'
                              : 'bg-[#F4FBF7] text-emerald-900 border-emerald-900/10 hover:border-[#65A30D]'
                          }`}
                        >
                          {goal}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mode Selection */}
                <div className="space-y-3">
                  <div className="text-sm font-bold text-[#14532D]">Danışmanlık Tercihiniz</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {['Yüz Yüze (Güneşli Klinik)', 'Online Diyet (Görüntülü & WhatsApp)'].map((mode) => {
                      const active = consultMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setConsultMode(mode)}
                          className={`rounded-2xl px-4 py-3 text-left text-xs sm:text-sm font-semibold border transition-all flex items-center justify-between ${
                            active
                              ? 'bg-[#ECFDF5] border-[#65A30D] text-[#14532D] ring-2 ring-[#65A30D]/20'
                              : 'bg-white border-emerald-900/10 text-emerald-800 hover:bg-[#F4FBF7]'
                          }`}
                        >
                          <span>{mode}</span>
                          {active && <CheckCircle2 className="w-4 h-4 text-[#65A30D] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Live Result Bento Card */}
              <div className="lg:col-span-5 rounded-3xl bg-[#14532D] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#65A30D]/30 blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                      Anlık VKİ Sonucunuz
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${vkiData.badgeClass}`}
                    >
                      {vkiData.category}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-3">
                    <span className="text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums text-white">
                      {vkiData.vki}
                    </span>
                    <span className="text-sm text-emerald-200 font-medium">kg/m²</span>
                  </div>

                  {/* Visual Scale Bar */}
                  <div className="space-y-2">
                    <div className="relative h-3 w-full rounded-full bg-white/15 overflow-hidden flex">
                      <div className="w-1/4 h-full bg-sky-400/80" />
                      <div className="w-1/4 h-full bg-[#84CC16]" />
                      <div className="w-1/4 h-full bg-amber-400/85" />
                      <div className="w-1/4 h-full bg-rose-400/85" />
                    </div>
                    <div className="relative h-3">
                      <div
                        className="absolute top-0 -translate-x-1/2 flex flex-col items-center transition-all duration-300"
                        style={{ left: `${vkiData.markerPercent}%` }}
                      >
                        <div className="w-3 h-3 rounded-full bg-white ring-4 ring-[#84CC16]" />
                      </div>
                    </div>
                    <div className="flex justify-between text-[10px] text-emerald-200/80 font-medium">
                      <span>Zayıf (&lt;18.5)</span>
                      <span>Normal</span>
                      <span>Fazla Kilolu</span>
                      <span>30+</span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs text-emerald-200">
                      <span>Sağlıklı İdeal Kilo Aralığınız:</span>
                      <strong className="text-lime-300 text-sm tabular-nums">
                        {vkiData.minIdeal} – {vkiData.maxIdeal} kg
                      </strong>
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed pt-1 border-t border-white/10">
                      {vkiData.recommendation}
                    </p>
                  </div>
                </div>

                <div className="relative mt-6 pt-2">
                  <button
                    type="button"
                    onClick={handleVkiWhatsApp}
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#65A30D] hover:bg-[#84CC16] text-white font-bold px-5 py-4 text-sm sm:text-base shadow-lg transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Sonucumu WhatsApp Ön Görüşmesine Aktar</span>
                  </button>
                  <p className="text-[11px] text-center text-emerald-200/80 mt-2.5">
                    Boy, kilo, VKİ ve hedef bilginiz doğrudan {BIZ_PHONE_DISPLAY} hattına iletilir.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMS BENTO SECTION */}
        <section id="programlar" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-emerald-200 px-3 py-1 text-xs font-bold text-[#14532D]">
                <Heart className="w-3.5 h-3.5 text-[#65A30D]" />
                Danışmanlık Alanlarımız
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14532D]">
                Online &amp; Yüz Yüze Diyet Programları
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'Tümü' },
                { id: 'yuz-yuze', label: 'Yüz Yüze (Güneşli)' },
                { id: 'online', label: 'Online Takip' },
                { id: 'ozel', label: 'Klinik & Özel Durumlar' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    activeFilter === tab.id
                      ? 'bg-[#14532D] text-white shadow-sm'
                      : 'bg-white text-emerald-900 border border-emerald-900/10 hover:border-[#65A30D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPrograms.map((program) => (
              <div
                key={program.id}
                className="group rounded-3xl bg-white border border-emerald-900/10 p-7 flex flex-col justify-between hover:border-[#65A30D]/60 hover:shadow-[0_14px_35px_-15px_rgba(20,83,45,0.16)] transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#ECFDF5] text-[#14532D] px-3 py-1 text-[11px] font-bold">
                      {program.mode}
                    </span>
                    <span className="text-[11px] font-semibold text-[#65A30D]">{program.badge}</span>
                  </div>

                  <h3 className="text-xl font-bold text-[#14532D] group-hover:text-[#65A30D] transition-colors">
                    {program.title}
                  </h3>

                  <p className="text-sm text-emerald-900/75 leading-relaxed">{program.desc}</p>

                  <ul className="space-y-2 pt-2">
                    {program.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs sm:text-sm text-emerald-900/85">
                        <CheckCircle2 className="w-4 h-4 text-[#65A30D] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp(
                      `Merhaba Dyt. Ezgi Şen, "${program.title}" (${program.mode}) programınız hakkında detaylı bilgi ve randevu almak istiyorum.`
                    )
                  }
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F4FBF7] hover:bg-[#14532D] text-[#14532D] hover:text-white border border-emerald-900/10 font-semibold py-3 text-sm transition-colors"
                >
                  <span>Program Hakkında Bilgi Al</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 3-STEP PROCESS BENTO */}
        <section className="rounded-3xl bg-[#ECFDF5] border border-emerald-200/80 p-7 sm:p-10 lg:p-12">
          <div className="max-w-2xl space-y-2 mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#65A30D]">
              <Zap className="w-4 h-4" />
              Danışmanlık Sürecimiz
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14532D]">
              3 Adımda Size Özel Beslenme Düzeni
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                icon: ShieldCheck,
                title: 'Kapsamlı Değerlendirme',
                desc: 'Kan tahlilleriniz, sağlık öykünüz, sevdiğiniz gıdalar ve günlük uyku-çalışma düzeniniz detaylıca analiz edilir.',
              },
              {
                step: '02',
                icon: Calendar,
                title: 'Kişiye Özel Planlama',
                desc: 'Mutfak alışkanlıklarınıza uygun, evdeki malzemelerle kolayca uygulanabilen esnek haftalık liste hazırlanır.',
              },
              {
                step: '03',
                icon: Award,
                title: 'Haftalık Takip & Koruma',
                desc: 'Güneşli klinikte veya online ortamda her hafta ilerlemeniz ölçülür, motivasyonunuz yüksek tutulur.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-3xl bg-white border border-emerald-900/10 p-6 sm:p-7 space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-[#14532D] text-[#84CC16] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-extrabold text-emerald-900/15 tabular-nums">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#14532D]">{item.title}</h3>
                  <p className="text-sm text-emerald-900/75 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* GOOGLE REVIEWS SECTION (4.9★ · 75 Yorum) */}
        <section id="yorumlar" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-emerald-900/10 px-3.5 py-1 text-xs font-bold text-[#14532D]">
                <Star className="w-3.5 h-3.5 fill-[#65A30D] text-[#65A30D]" />
                <span>4.9 / 5.0 Google Değerlendirmesi</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14532D]">
                75 Danışanımızın Ortak Deneyimi
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                openWhatsApp('Merhaba Dyt. Ezgi Şen, danışan süreçleriniz ve randevu hakkında bilgi almak istiyorum.')
              }
              className="inline-flex items-center gap-2 text-sm font-bold text-[#14532D] hover:text-[#65A30D] transition-colors"
            >
              <span>Siz de Başlayın</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REVIEWS.map((review) => (
              <div
                key={review.name}
                className="rounded-3xl bg-white border border-emerald-900/10 p-7 flex flex-col justify-between space-y-5 shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#65A30D] text-[#65A30D]" />
                    ))}
                  </div>
                  <p className="text-sm text-emerald-950/80 leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                </div>
                <div className="pt-4 border-t border-emerald-900/10">
                  <div className="text-sm font-bold text-[#14532D]">{review.name}</div>
                  <div className="text-xs text-emerald-700/75">{review.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT & APPOINTMENT BENTO */}
        <section id="iletisim" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Location & Info Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#14532D] text-white p-7 sm:p-9 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-lime-300">
                <MapPin className="w-3.5 h-3.5" />
                Güneşli Merkez Kliniği
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                {BIZ_NAME}
              </h2>
              <p className="text-sm text-emerald-100/85 leading-relaxed">
                Güneşli Üsküp Caddesi üzerindeki merkezimizde yüz yüze görüşebilir veya Türkiye&apos;nin her yerinden
                online danışmanlık alabilirsiniz.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#84CC16] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Açık Adres</div>
                  <div className="text-emerald-100/80">{BIZ_ADDRESS}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#84CC16] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Telefon &amp; WhatsApp</div>
                  <a href="tel:+905411901786" className="text-lime-300 hover:underline font-medium">
                    {BIZ_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#84CC16] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Çalışma Saatleri</div>
                  <div className="text-emerald-100/80">Pazartesi – Cumartesi: 09:30 – 19:00</div>
                </div>
              </div>
            </div>

            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(BIZ_ADDRESS)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold py-3.5 px-5 text-sm transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#84CC16]" />
              <span>Google Haritalar&apos;da Yol Tarifi Al</span>
            </a>
          </div>

          {/* Quick WhatsApp Appointment Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-emerald-900/10 p-7 sm:p-9 shadow-sm">
            <div className="space-y-2 mb-6">
              <h3 className="text-2xl font-extrabold text-[#14532D]">Hızlı Ön Görüşme &amp; Randevu Formu</h3>
              <p className="text-sm text-emerald-900/75">
                Bilgilerinizi doldurun, talebiniz doğrudan kliniğimizin WhatsApp hattına hazır mesaj olarak açılsın.
              </p>
            </div>

            <form onSubmit={handleQuickFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="form-name" className="text-xs font-bold text-[#14532D]">
                    Adınız Soyadınız
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Örn. Ayşe Yılmaz"
                    className="w-full rounded-2xl bg-[#F4FBF7] border border-emerald-900/15 px-4 py-3 text-sm text-[#14532D] placeholder:text-emerald-800/40 focus:outline-none focus:border-[#65A30D]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="form-phone" className="text-xs font-bold text-[#14532D]">
                    Telefon Numaranız
                  </label>
                  <input
                    id="form-phone"
                    type="tel"
                    required
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    className="w-full rounded-2xl bg-[#F4FBF7] border border-emerald-900/15 px-4 py-3 text-sm text-[#14532D] placeholder:text-emerald-800/40 focus:outline-none focus:border-[#65A30D]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[#14532D] block">Görüşme Tercihi</span>
                <div className="grid grid-cols-2 gap-3">
                  {['Yüz Yüze (Güneşli)', 'Online Diyet'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFormMode(opt)}
                      className={`rounded-2xl py-3 px-4 text-xs sm:text-sm font-semibold border transition-all ${
                        formMode === opt
                          ? 'bg-[#ECFDF5] border-[#65A30D] text-[#14532D]'
                          : 'bg-[#F4FBF7] border-emerald-900/10 text-emerald-800'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="form-note" className="text-xs font-bold text-[#14532D]">
                  Kısa Notunuz / Hedefiniz (Opsiyonel)
                </label>
                <textarea
                  id="form-note"
                  rows={3}
                  value={formNote}
                  onChange={(e) => setFormNote(e.target.value)}
                  placeholder="Kilo verme, insülin direnci, online takip vb. hedeflerinizi kısaca yazabilirsiniz..."
                  className="w-full rounded-2xl bg-[#F4FBF7] border border-emerald-900/15 px-4 py-3 text-sm text-[#14532D] placeholder:text-emerald-800/40 focus:outline-none focus:border-[#65A30D]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#65A30D] hover:bg-[#14532D] text-white font-bold py-4 px-6 text-sm sm:text-base shadow-sm transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp ile Randevu Talebi Gönder</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-emerald-900/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-emerald-900/70">
          <div className="font-semibold text-[#14532D]">
            © {new Date().getFullYear()} {BIZ_NAME}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span>{BIZ_ADDRESS}</span>
            <span className="hidden sm:inline">•</span>
            <a href="tel:+905411901786" className="font-semibold text-[#14532D] hover:text-[#65A30D]">
              {BIZ_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
