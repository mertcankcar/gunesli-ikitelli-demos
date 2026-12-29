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
} from 'lucide-react';

const BIZ = {
  name: 'BURCU ŞANLI VIP HAİR MAKEUP STUDİO',
  shortName: 'BURCU ŞANLI',
  subtitle: 'VIP HAIR & MAKEUP STUDIO',
  phoneDisplay: '0536 708 75 05',
  waNumber: '905367087505',
  address: 'Güneşli Mahallesi, Üsküp caddesi, 1349. Sk. no:2/1, 34212 Bağcılar/İstanbul',
  rating: '4.9',
  reviewCount: 137,
  agencyPhoneDisplay: '0545 788 02 35',
  agencyWaNumber: '905457880235',
};

const PACKAGES = [
  {
    id: 'gelin-porselen',
    title: 'Gelin Saçı + Porselen Makyaj',
    tag: 'En Çok Tercih Edilen',
    duration: '3.5 - 4 Saat · VIP Gelin Odası',
    desc: '24 saat kalıcı, suya ve neme dayanıklı HD porselen makyaj ile yüz hatlarınıza özel tasarlanan haute couture gelin saçı.',
    includes: [
      'Cilt tipine özel nem & baz hazırlığı',
      'HD porselen makyaj & ipek kirpik',
      'Kişiye özel gelin saçı & duvak sabitliği',
      'VIP ikramlar ve gün boyu rötuş kiti',
    ],
  },
  {
    id: 'kina-nisan',
    title: 'Kına & Nişan',
    tag: 'Özel Konsept',
    duration: '2.5 - 3 Saat · Konsept Tasarım',
    desc: 'Bindallı veya nişan elbisenizin rengine, yaka kesimine ve mekan ışığına göre kusursuz renk uyumuyla hazırlanan özel gün görünümü.',
    includes: [
      'Kıyafet & takı uyumlu göz makyajı',
      'Işıltılı ten & kontür uygulaması',
      'Maşa, dalga veya modern topuz tasarımı',
      'Aksesuar ve taç yerleşimi',
    ],
  },
  {
    id: 'turban-tasarim',
    title: 'Türban Tasarım',
    tag: 'Haute Couture',
    duration: '2.5 - 3 Saat · Tam Mahremiyet',
    desc: 'VIP kapalı gelin odamızda, iğnesiz iz bırakmayan tekniklerle yüz şeklinize zarafet katan modern veya klasik türban tasarımı.',
    includes: [
      'Tam mahremiyetli VIP hazırlık odası',
      'Yüz oranına göre drape & boneli tasarım',
      'Duvak ve taç uyumlu ipek katlama',
      'Porselen gelin makyajı ile tam uyum',
    ],
  },
  {
    id: 'vip-prova',
    title: 'VIP Prova',
    tag: 'Ön Hazırlık',
    duration: '90 Dakika · Birebir Danışmanlık',
    desc: 'Düğün gününüzden önce saç ve makyaj stilinizi netleştirmek, cilt alt tonunuza en uygun ürünleri deneyimlemek için birebir prova seansı.',
    includes: [
      'Yüz analizi & gelinlik yakası değerlendirmesi',
      '2 farklı saç modeli denemesi',
      'Ten & dudak tonu kalıcılık testi',
      'Düğün günü zaman planlaması',
    ],
  },
];

const ADDONS = [
  { id: 'cilt-hazirlik', label: 'Lüks Cilt Hazırlığı & Işıltı Serumu' },
  { id: 'kirpik-kas', label: 'İpek Kirpik & Kaş Sabitleme' },
  { id: 'nedime-anne', label: 'Nedime / Anne Hazırlığı (+1 Kişi)' },
  { id: 'otel-vip', label: 'Otel / Mekan VIP Ekip Eşliği' },
];

const REVIEWS = [
  {
    name: 'Zeynep A.',
    service: 'Gelin Saçı & Porselen Makyaj',
    text: 'Güneşli’deki stüdyoya girdiğim andan itibaren kendimi çok özel hissettim. Sabah 9’da yapılan makyajım gece 1’de bile ilk anki gibi tazeydi, asla ağırlık yapmadı.',
    date: '2 hafta önce',
  },
  {
    name: 'Elif K.',
    service: 'VIP Türban Tasarım',
    text: 'Tamamen bize ayrılan VIP odada çok rahat hazırlandık. Türban drapesi o kadar zarif ve sağlamdı ki düğün boyunca hiç bozulmadı. Burcu Hanım ve ekibine minnettarım.',
    date: '1 ay önce',
  },
  {
    name: 'Melis D.',
    service: 'Kına & Nişan Konsepti',
    text: 'Nişan elbiseme uygun tonları tek seferde yakaladılar. Fotoğraflarda cildim porselen gibi çıktı. 137 yorumun her birini sonuna kadar hak eden bir atelier.',
    date: '1 ay önce',
  },
];

export default function Demo10({ lead }) {
  const bizName = lead?.name || BIZ.name;
  const bizPhone = lead?.phone || BIZ.phoneDisplay;
  const bizAddress = lead?.address || BIZ.address;
  const bizRating = lead?.rating || BIZ.rating;
  const bizReviews = lead?.reviews || BIZ.reviewCount;

  const [showAgencyBar, setShowAgencyBar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceTab, setActiveServiceTab] = useState('gelin-porselen');

  // Interactive Gelin & Özel Gün Paket Oluşturucu state
  const [selectedPackage, setSelectedPackage] = useState(PACKAGES[0].title);
  const [selectedAddons, setSelectedAddons] = useState(['Lüks Cilt Hazırlığı & Işıltı Serumu']);
  const [eventDate, setEventDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Sabah (08:30)');
  const [guestName, setGuestName] = useState('');
  const [guestNote, setGuestNote] = useState('');

  const toggleAddon = (label) => {
    setSelectedAddons((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const activePackageObj =
    PACKAGES.find((p) => p.id === activeServiceTab) || PACKAGES[0];

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const formattedDate = eventDate
      ? new Date(eventDate).toLocaleDateString('tr-TR', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })
      : 'Tarih henüz net değil (Bilgi almak istiyorum)';

    const addonsText =
      selectedAddons.length > 0 ? selectedAddons.join(', ') : 'Ekstra seçim yok';

    const message = [
      `Merhaba Burcu Şanlı VIP Studio,`,
      `Web sitenizdeki Paket Oluşturucu üzerinden randevu/fiyat bilgisi almak istiyorum:`,
      ``,
      `• Paket: ${selectedPackage}`,
      `• Tarih: ${formattedDate}`,
      `• Saat Tercihi: ${timeSlot}`,
      `• Ekstra Dokunuşlar: ${addonsText}`,
      guestName ? `• Ad Soyad: ${guestName}` : null,
      guestNote ? `• Notum: ${guestNote}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${BIZ.waNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const agencyWaUrl = `https://wa.me/${BIZ.agencyWaNumber}?text=${encodeURIComponent(
    `Merhaba, ${bizName} için hazırlanan 7.500 TL Anahtar Teslim web tasarım demosu hakkında bilgi almak istiyorum.`
  )}`;

  const quickBizWaUrl = `https://wa.me/${BIZ.waNumber}?text=${encodeURIComponent(
    `Merhaba Burcu Şanlı VIP Hair Makeup Studio, gelin / özel gün randevusu hakkında bilgi almak istiyorum.`
  )}`;

  return (
    <div
      className="min-h-screen bg-[#FDF2F4] text-[#4C0519] selection:bg-[#BE123C] selection:text-white"
      style={{
        fontFamily:
          "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Dismissible Agency Demo Bar */}
      {showAgencyBar && (
        <div className="bg-[#4C0519] text-[#FDF2F4] border-b border-[#BE123C]/40 px-4 py-2.5 text-xs sm:text-sm relative z-50">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 pr-7">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FDA4AF] shrink-0" />
              <span className="font-medium tracking-wide">
                Özel Tasarım Demo: <strong className="text-white">{bizName}</strong> ·
                Anahtar Teslim: <strong className="text-[#FDA4AF]">7.500 TL</strong>
              </span>
            </div>
            <a
              href={agencyWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#BE123C] hover:bg-[#9F1239] text-white px-3 py-1 rounded-full text-xs font-semibold transition-colors shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp: {BIZ.agencyPhoneDisplay}</span>
            </a>
          </div>
          <button
            type="button"
            onClick={() => setShowAgencyBar(false)}
            aria-label="Demo barını kapat"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#FDA4AF] hover:text-white p-1 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Atelier Navigation */}
      <header className="sticky top-0 z-40 bg-[#FDF2F4]/90 backdrop-blur-md border-b border-[#4C0519]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full bg-[#4C0519] text-[#FDF2F4] flex items-center justify-center font-display-serif text-lg tracking-widest border border-[#BE123C]/50 group-hover:scale-105 transition-transform">
              BŞ
            </div>
            <div>
              <div className="font-display-serif text-base sm:text-lg font-semibold tracking-[0.12em] text-[#4C0519] leading-none">
                {BIZ.shortName}
              </div>
              <div className="text-[10px] tracking-[0.26em] uppercase text-[#BE123C] font-semibold mt-1">
                {BIZ.subtitle}
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4C0519]/80">
            <a href="#hizmetler" className="hover:text-[#BE123C] transition-colors">
              Atelier Hizmetleri
            </a>
            <a href="#paket-olusturucu" className="hover:text-[#BE123C] transition-colors">
              Paket Oluşturucu
            </a>
            <a href="#yorumlar" className="hover:text-[#BE123C] transition-colors">
              Gelin Yorumları ({bizReviews})
            </a>
            <a href="#iletisim" className="hover:text-[#BE123C] transition-colors">
              Konum & İletişim
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${BIZ.waNumber}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4C0519] hover:text-[#BE123C] px-3 py-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#BE123C]" />
              <span>{bizPhone}</span>
            </a>
            <a
              href="#paket-olusturucu"
              className="inline-flex items-center gap-2 bg-[#4C0519] hover:bg-[#BE123C] text-[#FDF2F4] px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-md shadow-[#4C0519]/15"
            >
              <span>Tarih Ayırt</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menüyü aç"
            className="md:hidden p-2 rounded-full border border-[#4C0519]/15 text-[#4C0519]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FDF2F4] border-b border-[#4C0519]/10 px-4 py-5 space-y-3">
            <a
              href="#hizmetler"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4C0519]"
            >
              Atelier Hizmetleri
            </a>
            <a
              href="#paket-olusturucu"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4C0519]"
            >
              Gelin & Özel Gün Paket Oluşturucu
            </a>
            <a
              href="#yorumlar"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4C0519]"
            >
              Google Yorumları ({bizRating}★ · {bizReviews})
            </a>
            <a
              href="#iletisim"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4C0519]"
            >
              Güneşli Stüdyo Adresi
            </a>
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={quickBizWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#BE123C] text-white py-3 rounded-full text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Randevu: {bizPhone}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Staggered Editorial Hero */}
      <section id="hero" className="relative overflow-hidden pt-10 pb-20 lg:pt-16 lg:pb-28">
        {/* Subtle Silk Ambient Glows */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#BE123C]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-24 w-[400px] h-[400px] rounded-full bg-[#4C0519]/5 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 border border-[#BE123C]/20 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#BE123C] animate-pulse" />
                <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#4C0519]">
                  Güneşli · Bağcılar VIP Bridal Atelier
                </span>
              </div>

              <h1
                className="font-display-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#4C0519] leading-[1.08] tracking-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                En Özel Gününüzde{' '}
                <span className="italic text-[#BE123C] font-normal">
                  İpek Zarafeti
                </span>{' '}
                ve Kusursuz Işıltı.
              </h1>

              <p className="text-base sm:text-lg text-[#4C0519]/75 leading-relaxed max-w-xl">
                {bizName} olarak porselen gelin makyajı, haute couture saç & türban
                tasarımı ve tam mahremiyetli VIP gelin odamızla düğün, nişan ve kına
                hazırlığınızı unutulmaz bir ritüele dönüştürüyoruz.
              </p>

              {/* Editorial Google Proof Card */}
              <div className="inline-flex flex-wrap items-center gap-4 bg-white/90 backdrop-blur-sm border border-[#4C0519]/10 rounded-2xl p-4 shadow-lg shadow-[#4C0519]/5">
                <div className="flex items-center gap-1.5 bg-[#4C0519] text-[#FDF2F4] px-3.5 py-2 rounded-xl">
                  <Star className="w-4 h-4 fill-[#FDA4AF] text-[#FDA4AF]" />
                  <span className="font-display-serif text-xl font-semibold">
                    {bizRating}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-[#BE123C]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                    <span className="text-xs font-bold uppercase tracking-wider ml-1 text-[#4C0519]">
                      Google Doğrulanmış
                    </span>
                  </div>
                  <p className="text-sm text-[#4C0519]/80 mt-0.5">
                    <strong className="text-[#4C0519]">{bizReviews}+ gerçek gelin</strong>{' '}
                    tarafından 5 yıldızlı kusursuz deneyim
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#paket-olusturucu"
                  className="inline-flex items-center gap-2.5 bg-[#BE123C] hover:bg-[#9F1239] text-white px-7 py-4 rounded-full text-sm sm:text-base font-semibold transition-all shadow-lg shadow-[#BE123C]/25 hover:-translate-y-0.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Gelin Paketini Oluştur</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={quickBizWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-white hover:bg-[#4C0519] text-[#4C0519] hover:text-white border border-[#4C0519]/20 px-6 py-4 rounded-full text-sm sm:text-base font-semibold transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#BE123C]" />
                  <span>WhatsApp: {bizPhone}</span>
                </a>
              </div>
            </div>

            {/* Staggered Editorial Visual Composition */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-4 items-start">
                {/* Primary Tall Editorial Frame */}
                <div className="col-span-7 relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#4C0519] via-[#6B0F2A] to-[#881337] text-[#FDF2F4] p-7 sm:p-8 min-h-[380px] sm:min-h-[430px] flex flex-col justify-between shadow-2xl shadow-[#4C0519]/20 border border-[#BE123C]/30">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] tracking-[0.25em] uppercase text-[#FDA4AF] font-semibold">
                      Atelier Signature
                    </span>
                    <Award className="w-5 h-5 text-[#FDA4AF]" />
                  </div>

                  <div className="my-auto py-8">
                    <div className="w-16 h-[1px] bg-[#FDA4AF]/50 mb-5" />
                    <p
                      className="font-display-serif text-2xl sm:text-3xl leading-snug italic text-white"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      “Her gelin, kendi hikayesinin en zarif başrolüdür.”
                    </p>
                    <p className="text-xs sm:text-sm text-[#FDF2F4]/75 mt-4 leading-relaxed">
                      24 saat kalıcı porselen ten uygulaması, suya dayanıklı formüller ve
                      yüz hatlarınıza özel ipek saç mimarisi.
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/15 text-xs text-[#FDA4AF]">
                    <span>VIP Gelin Odası</span>
                    <span className="font-semibold text-white">Güneşli, İstanbul</span>
                  </div>
                </div>

                {/* Staggered Secondary Column */}
                <div className="col-span-5 space-y-4 mt-8 sm:mt-14">
                  <div className="rounded-[1.75rem] bg-white p-5 sm:p-6 border border-[#4C0519]/10 shadow-xl shadow-[#4C0519]/5">
                    <div className="w-10 h-10 rounded-full bg-[#FDF2F4] flex items-center justify-center text-[#BE123C] mb-4">
                      <Heart className="w-5 h-5" />
                    </div>
                    <h3
                      className="font-display-serif text-lg font-semibold text-[#4C0519]"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Tam Mahremiyet
                    </h3>
                    <p className="text-xs text-[#4C0519]/70 mt-1.5 leading-relaxed">
                      Türban tasarım ve gelin hazırlığı için tamamen size özel ayrılmış
                      VIP stüdyo alanı.
                    </p>
                  </div>

                  <div className="rounded-[1.75rem] bg-gradient-to-br from-[#FFE4E6] to-[#FDF2F4] p-5 sm:p-6 border border-[#BE123C]/20 shadow-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#BE123C]">
                        Müşteri Memnuniyeti
                      </span>
                      <Sparkles className="w-4 h-4 text-[#BE123C]" />
                    </div>
                    <div
                      className="font-display-serif text-3xl font-bold text-[#4C0519]"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {bizRating} / 5.0
                    </div>
                    <p className="text-xs text-[#4C0519]/75 mt-1">
                      {bizReviews} Google yorumunda kusursuz hijyen ve kalıcılık puanı
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Trust Strip */}
      <section className="border-y border-[#4C0519]/10 bg-white/70 backdrop-blur-sm py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#BE123C] shrink-0" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#4C0519]">
                Orijinal Lüks Kozmetik
              </div>
              <div className="text-xs text-[#4C0519]/65">
                Dermatolojik & HD Porselen
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Star className="w-5 h-5 text-[#BE123C] shrink-0" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#4C0519]">
                {bizRating}★ Google Puanı
              </div>
              <div className="text-xs text-[#4C0519]/65">
                {bizReviews}+ Doğrulanmış Yorum
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Layers className="w-5 h-5 text-[#BE123C] shrink-0" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#4C0519]">
                Haute Couture Türban
              </div>
              <div className="text-xs text-[#4C0519]/65">
                VIP Kapalı Hazırlık Odası
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-[#BE123C] shrink-0" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#4C0519]">
                Güneşli · Üsküp Cad.
              </div>
              <div className="text-xs text-[#4C0519]/65">
                Merkezi & Kolay Ulaşım
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Atelier Services Showcase */}
      <section id="hizmetler" className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#BE123C]">
              Atelier Koleksiyonu
            </span>
            <h2
              className="font-display-serif text-3xl sm:text-4xl font-medium text-[#4C0519] mt-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Her Detayı Size Özel Tasarlanan{' '}
              <span className="italic text-[#BE123C]">VIP Hazırlık</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Service Tabs */}
            <div className="lg:col-span-5 space-y-3">
              {PACKAGES.map((pkg) => {
                const isActive = pkg.id === activeServiceTab;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setActiveServiceTab(pkg.id)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                      isActive
                        ? 'bg-[#4C0519] text-[#FDF2F4] border-[#4C0519] shadow-xl shadow-[#4C0519]/15'
                        : 'bg-white/80 hover:bg-white text-[#4C0519] border-[#4C0519]/10'
                    }`}
                  >
                    <div>
                      <div
                        className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${
                          isActive ? 'text-[#FDA4AF]' : 'text-[#BE123C]'
                        }`}
                      >
                        {pkg.tag}
                      </div>
                      <div
                        className="font-display-serif text-lg font-medium"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {pkg.title}
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        isActive ? 'translate-x-1 text-[#FDA4AF]' : 'text-[#4C0519]/40'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Service Detail Card */}
            <div className="lg:col-span-7 bg-white rounded-[2rem] p-7 sm:p-10 border border-[#4C0519]/10 shadow-xl shadow-[#4C0519]/5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#4C0519]/10">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#BE123C] bg-[#FDF2F4] px-3 py-1 rounded-full">
                    {activePackageObj.tag}
                  </span>
                  <h3
                    className="font-display-serif text-2xl sm:text-3xl font-medium text-[#4C0519] mt-3"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {activePackageObj.title}
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#4C0519]/75 bg-[#FDF2F4] px-3.5 py-2 rounded-xl">
                  <Clock className="w-4 h-4 text-[#BE123C]" />
                  <span>{activePackageObj.duration}</span>
                </div>
              </div>

              <p className="text-[#4C0519]/80 leading-relaxed mt-6">
                {activePackageObj.desc}
              </p>

              <div className="grid sm:grid-cols-2 gap-3.5 mt-7">
                {activePackageObj.includes.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 bg-[#FDF2F4]/70 p-3.5 rounded-xl border border-[#BE123C]/10"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#BE123C] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#4C0519] font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#4C0519]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#4C0519]/65">
                  Tarih müsaitliği ve size özel fiyat teklifi için paket oluşturucuya
                  aktarın.
                </span>
                <a
                  href="#paket-olusturucu"
                  onClick={() => setSelectedPackage(activePackageObj.title)}
                  className="inline-flex items-center gap-2 bg-[#BE123C] hover:bg-[#9F1239] text-white px-6 py-3 rounded-full text-sm font-semibold transition-all"
                >
                  <span>Bu Paketi Seç & Tarih Belirle</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Gelin & Özel Gün Paket Oluşturucu */}
      <section
        id="paket-olusturucu"
        className="py-20 lg:py-24 bg-gradient-to-b from-white/60 to-[#FDF2F4] border-y border-[#4C0519]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#BE123C]">
              Kişiye Özel Planlama
            </span>
            <h2
              className="font-display-serif text-3xl sm:text-4xl font-medium text-[#4C0519] mt-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Gelin & Özel Gün{' '}
              <span className="italic text-[#BE123C]">Paket Oluşturucu</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4C0519]/75 mt-3">
              İhtiyacınız olan hizmeti, ekstra dokunuşları ve etkinlik tarihinizi seçin;
              size özel VIP müsaitlik ve fiyat bilgisini tek tıkla WhatsApp üzerinden
              alın.
            </p>
          </div>

          <form
            onSubmit={handleWhatsAppSubmit}
            className="grid lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Builder Controls */}
            <div className="lg:col-span-7 bg-white rounded-[2rem] p-6 sm:p-9 border border-[#4C0519]/10 shadow-xl shadow-[#4C0519]/5 space-y-8">
              {/* Step 1 */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#BE123C] mb-3">
                  1. Ana Konsept Seçimi
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {PACKAGES.map((pkg) => {
                    const selected = selectedPackage === pkg.title;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPackage(pkg.title)}
                        className={`p-4 rounded-2xl border text-left transition-all ${
                          selected
                            ? 'bg-[#FDF2F4] border-[#BE123C] ring-2 ring-[#BE123C]/20'
                            : 'bg-white border-[#4C0519]/15 hover:border-[#BE123C]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#4C0519]">
                            {pkg.title}
                          </span>
                          <div
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              selected
                                ? 'border-[#BE123C] bg-[#BE123C]'
                                : 'border-[#4C0519]/30'
                            }`}
                          >
                            {selected && (
                              <div className="w-1.5 h-1.5 rounded-full bg-white" />
                            )}
                          </div>
                        </div>
                        <div className="text-xs text-[#4C0519]/65 mt-1">
                          {pkg.duration}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2 */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#BE123C] mb-3">
                  2. Ekstra VIP Dokunuşlar (Opsiyonel)
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.label);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.label)}
                        className={`p-3.5 rounded-xl border text-left text-sm flex items-center gap-3 transition-all ${
                          active
                            ? 'bg-[#4C0519] text-white border-[#4C0519]'
                            : 'bg-[#FDF2F4]/50 text-[#4C0519] border-[#4C0519]/10 hover:border-[#BE123C]/40'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[#FDA4AF]' : 'text-[#BE123C]/50'
                          }`}
                        />
                        <span className="font-medium">{addon.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3 */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="event-date"
                    className="block text-xs font-bold uppercase tracking-widest text-[#BE123C] mb-2"
                  >
                    3. Etkinlik Tarihi
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#BE123C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="event-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#4C0519]/20 bg-[#FDF2F4]/40 text-sm text-[#4C0519] focus:outline-none focus:border-[#BE123C]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="time-slot"
                    className="block text-xs font-bold uppercase tracking-widest text-[#BE123C] mb-2"
                  >
                    Hazırlık Saati
                  </label>
                  <select
                    id="time-slot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#4C0519]/20 bg-[#FDF2F4]/40 text-sm text-[#4C0519] focus:outline-none focus:border-[#BE123C]"
                  >
                    <option value="Sabah (08:30)">Sabah (08:30)</option>
                    <option value="Öğle (11:30)">Öğle (11:30)</option>
                    <option value="Öğleden Sonra (14:30)">Öğleden Sonra (14:30)</option>
                    <option value="Esnek / Görüşelim">Esnek / Görüşelim</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block text-xs font-semibold text-[#4C0519]/80 mb-1.5"
                  >
                    Adınız Soyadınız
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    placeholder="Örn: Selin Yılmaz"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#4C0519]/20 bg-[#FDF2F4]/40 text-sm text-[#4C0519] focus:outline-none focus:border-[#BE123C]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="guest-note"
                    className="block text-xs font-semibold text-[#4C0519]/80 mb-1.5"
                  >
                    Gelinlik / Konsept Notunuz
                  </label>
                  <input
                    id="guest-note"
                    type="text"
                    placeholder="Örn: Helenistik gelinlik, doğal tonlar"
                    value={guestNote}
                    onChange={(e) => setGuestNote(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#4C0519]/20 bg-[#FDF2F4]/40 text-sm text-[#4C0519] focus:outline-none focus:border-[#BE123C]"
                  />
                </div>
              </div>
            </div>

            {/* Right Live Summary Card */}
            <div className="lg:col-span-5 bg-[#4C0519] text-[#FDF2F4] rounded-[2rem] p-7 sm:p-9 shadow-2xl shadow-[#4C0519]/25 border border-[#BE123C]/40 lg:sticky lg:top-28">
              <div className="flex items-center justify-between pb-5 border-b border-white/15">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#FDA4AF] font-semibold">
                    Atelier Özeti
                  </span>
                  <h3
                    className="font-display-serif text-2xl text-white mt-1"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Seçilen VIP Paketiniz
                  </h3>
                </div>
                <Scissors className="w-6 h-6 text-[#FDA4AF]" />
              </div>

              <div className="space-y-4 py-6 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#FDF2F4]/65">Ana Hizmet:</span>
                  <span className="font-semibold text-right text-white">
                    {selectedPackage}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#FDF2F4]/65">Etkinlik Tarihi:</span>
                  <span className="font-semibold text-right text-[#FDA4AF]">
                    {eventDate
                      ? new Date(eventDate).toLocaleDateString('tr-TR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })
                      : 'Tarih Seçiniz'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#FDF2F4]/65">Saat Tercihi:</span>
                  <span className="font-semibold text-right text-white">{timeSlot}</span>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <span className="text-[#FDF2F4]/65 block mb-2">
                    Eklenen Dokunuşlar ({selectedAddons.length}):
                  </span>
                  {selectedAddons.length > 0 ? (
                    <ul className="space-y-1.5">
                      {selectedAddons.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-[#FDA4AF]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-xs text-[#FDF2F4]/50 italic">
                      Ekstra hizmet seçilmedi
                    </span>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#BE123C] hover:bg-[#E11D48] text-white py-4 px-6 rounded-full font-semibold text-sm sm:text-base transition-all shadow-lg shadow-black/20 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Tarih & Paketi WhatsApp'tan Gönder</span>
              </button>

              <p className="text-[11px] text-center text-[#FDF2F4]/60 mt-4">
                Doğrudan {bizPhone} numaralı Burcu Şanlı VIP Studio hattına yönlendirilir.
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section id="yorumlar" className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#BE123C]">
                Gerçek Gelin Deneyimleri
              </span>
              <h2
                className="font-display-serif text-3xl sm:text-4xl font-medium text-[#4C0519] mt-2"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {bizReviews}+ Yorumda{' '}
                <span className="italic text-[#BE123C]">{bizRating} Yıldız</span>{' '}
                Memnuniyet
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 bg-white px-5 py-3 rounded-full border border-[#4C0519]/10 shadow-sm">
              <div className="flex text-[#BE123C]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#4C0519]">
                {bizRating} / 5 · Google Haritalar
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <article
                key={review.name}
                className="bg-white rounded-[1.75rem] p-7 border border-[#4C0519]/10 shadow-lg shadow-[#4C0519]/5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-[#BE123C] gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-[#4C0519]/50">{review.date}</span>
                  </div>
                  <p className="text-sm text-[#4C0519]/80 leading-relaxed italic">
                    “{review.text}”
                  </p>
                </div>
                <div className="pt-5 mt-6 border-t border-[#4C0519]/10">
                  <div className="font-semibold text-sm text-[#4C0519]">
                    {review.name}
                  </div>
                  <div className="text-xs text-[#BE123C] font-medium mt-0.5">
                    {review.service}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Atelier Location Footer */}
      <footer
        id="iletisim"
        className="bg-[#4C0519] text-[#FDF2F4] pt-16 pb-10 border-t border-[#BE123C]/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#BE123C] text-white flex items-center justify-center font-display-serif text-base tracking-widest">
                  BŞ
                </div>
                <div>
                  <div className="font-display-serif text-lg tracking-wider text-white">
                    {bizName}
                  </div>
                  <div className="text-[11px] tracking-[0.2em] uppercase text-[#FDA4AF]">
                    Güneşli · Bağcılar · İstanbul
                  </div>
                </div>
              </div>
              <p className="text-sm text-[#FDF2F4]/75 leading-relaxed max-w-md">
                Porselen gelin makyajı, kişiye özel gelin saçı ve VIP türban tasarımında
                Güneşli’nin en yüksek puanlı bridal stüdyosu.
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FDA4AF]">
                Stüdyo Adresi
              </h4>
              <div className="flex items-start gap-2.5 text-sm text-[#FDF2F4]/85">
                <MapPin className="w-4 h-4 text-[#FDA4AF] shrink-0 mt-1" />
                <span>{bizAddress}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#FDF2F4]/85">
                <Clock className="w-4 h-4 text-[#FDA4AF] shrink-0" />
                <span>Haftanın Her Günü: 09:00 – 20:00 (VIP Erken Randevu)</span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FDA4AF]">
                Hızlı Randevu
              </h4>
              <a
                href={`tel:${BIZ.waNumber}`}
                className="flex items-center gap-2.5 text-base font-semibold text-white hover:text-[#FDA4AF] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#FDA4AF]" />
                <span>{bizPhone}</span>
              </a>
              <a
                href={quickBizWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#BE123C] hover:bg-[#E11D48] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors mt-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#FDF2F4]/55">
            <span>© {new Date().getFullYear()} {bizName}. Tüm hakları saklıdır.</span>
            <span>Pastel Silk & Rose Atelier Concept</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
