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

const TREATMENTS = [
  {
    id: 'implant',
    name: 'İmplant',
    badge: '3D Dijital Planlama',
    tagline: 'Eksik dişleriniz için doğal kök konforunda kalıcı çözüm.',
    duration: '15–30 Dakika İşlem · 2–3 Ay İyileşme',
    sessions: '2 Ana Aşama',
    comfort: 'Lokal Anestezi ile Ağrısız',
    description:
      'Güneşli kliniğimizde 3D panoramik görüntüleme ile çene kemiğiniz milimetrik olarak analiz edilir. Kişiye özel implant yerleşimi sayesinde doğal diş fonksiyonuna ve estetiğine en yakın sonuç elde edilir.',
    steps: [
      'Dijital muayene, röntgen ve 3D kemik yoğunluğu analizi',
      'Ağrısız lokal anestezi altında implantın yerleştirilmesi',
      'Kişiye özel zirkonyum veya porselen üst yapı uygulaması',
    ],
    whatsappText:
      'Merhaba DF Diş Güneşli Polikliniği, İmplant tedavisi ve muayene randevusu hakkında bilgi almak istiyorum.',
  },
  {
    id: 'zirkonyum',
    name: 'Zirkonyum Kaplama',
    badge: 'Doğal Işık Geçirgenliği',
    tagline: 'Diş etiyle tam uyumlu, metal desteksiz estetik gülüş tasarımı.',
    duration: '5–7 Gün Toplam Süre',
    sessions: '2–3 Seans',
    comfort: 'Dijital Ölçü Teknolojisi',
    description:
      'Işık geçirgenliği doğal diş minesine çok yakın olan zirkonyum alt yapı sayesinde gri yansıma oluşmaz. Gülüş hattınıza, yüz oranlarınıza ve ten renginize özel olarak tasarlanır.',
    steps: [
      'Gülüş analizi ve dijital tarama ile hassas ölçü alımı',
      'Geçici dişler ile günlük konforun korunması',
      'Estetik prova ve kalıcı zirkonyum kronların sabitlenmesi',
    ],
    whatsappText:
      'Merhaba DF Diş Güneşli Polikliniği, Zirkonyum Kaplama ve gülüş tasarımı hakkında bilgi almak istiyorum.',
  },
  {
    id: 'ortodonti',
    name: 'Ortodonti',
    badge: 'Şeffaf Plak & Braket',
    tagline: 'Her yaşta sağlıklı kapanış ve simetrik diş dizilimi.',
    duration: '6–18 Ay Tedavi Süreci',
    sessions: '4–6 Haftada 1 Kontrol',
    comfort: 'Şeffaf Plak veya Estetik Braket',
    description:
      'Çapraşıklık ve kapanış bozuklukları hem estetik görünümü hem de çene eklemi sağlığını etkiler. Kliniğimizde geleneksel braketlerin yanı sıra görünmez şeffaf plak seçenekleri de sunulmaktadır.',
    steps: [
      'Ortodontik analiz, fotoğraf ve dijital modelleme',
      'Size en uygun şeffaf plak veya tel tedavi planının oluşturulması',
      'Düzenli kontroller ve pekiştirme aşaması ile kalıcı sonuç',
    ],
    whatsappText:
      'Merhaba DF Diş Güneşli Polikliniği, Ortodonti (tel / şeffaf plak) tedavisi için randevu almak istiyorum.',
  },
  {
    id: 'beyazlatma',
    name: 'Beyazlatma',
    badge: 'Ofis Tipi Lazer',
    tagline: 'Tek seansta 3–4 tona kadar güvenli ve parlak diş rengi.',
    duration: '45 Dakika Tek Seans',
    sessions: '1 Seans',
    comfort: 'Mine Dostu Hassasiyet Koruması',
    description:
      'Kahve, çay ve günlük alışkanlıkların oluşturduğu renklenmeleri diş minesine zarar vermeden giderir. Diş eti koruyucu bariyer eşliğinde kontrollü ışık aktivasyonu ile uygulanır.',
    steps: [
      'Profesyonel diş taşı temizliği ve yüzey parlatma',
      'Diş eti koruyucu bariyer ve beyazlatıcı jel uygulaması',
      'Soğuk ışık aktivasyonu ve hassasiyet giderici bakım',
    ],
    whatsappText:
      'Merhaba DF Diş Güneşli Polikliniği, Diş Beyazlatma işlemi hakkında bilgi ve randevu almak istiyorum.',
  },
];

const REVIEWS = [
  {
    name: 'Selin Y.',
    treatment: 'Zirkonyum Kaplama',
    rating: 5,
    comment:
      'Cumhuriyet Caddesi üzerinde ulaşımı çok kolay, içeri girdiğiniz anda ferah ve tertemiz bir klinik karşılıyor. Zirkonyum dişlerim kendi dişim gibi doğal duruyor.',
  },
  {
    name: 'Murat K.',
    treatment: 'İmplant Tedavisi',
    rating: 5,
    comment:
      'İmplant yaptırmaktan çok çekiniyordum ama doktorlarımız her adımı tek tek anlattı. İşlem sırasında hiçbir ağrı hissetmedim, sonraki kontrollerde de çok ilgililerdi.',
  },
  {
    name: 'Ayşe D.',
    treatment: 'Diş Beyazlatma & Bakım',
    rating: 5,
    comment:
      'Randevu saatine tam uyulması ve hijyen seviyesi gerçekten üst düzey. Güneşli bölgesinde gönül rahatlığıyla tercih edilebilecek bir poliklinik.',
  },
];

const TIME_SLOTS = ['09:30 – 12:00', '12:00 – 15:00', '15:00 – 18:30', '18:30 – 20:00'];

export default function Demo03({ lead }) {
  const businessName = lead?.name || 'DF DİŞ GÜNEŞLİ POLİKLİNİĞİ';
  const phoneDisplay = lead?.phone || '0551 989 44 05';
  const whatsappNumber = '905519894405';
  const address =
    lead?.address || 'Hürriyet, Cumhuriyet Cd. 21/A, 34212 Bağcılar/İstanbul';
  const googleRating = lead?.rating || '4.8';
  const reviewCount = lead?.reviewCount || '58';

  const [showAgencyBar, setShowAgencyBar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTreatmentId, setActiveTreatmentId] = useState('implant');

  // Floating glass appointment card state
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [selectedService, setSelectedService] = useState('İmplant Muayenesi');
  const [selectedSlot, setSelectedSlot] = useState('12:00 – 15:00');

  const activeTreatment =
    TREATMENTS.find((t) => t.id === activeTreatmentId) || TREATMENTS[0];

  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    const cleanName = patientName.trim() || 'Belirtilmedi';
    const cleanPhone = patientPhone.trim() || 'Belirtilmedi';
    const message = `Merhaba ${businessName}, web siteniz üzerinden randevu talebi oluşturuyorum.%0A• Ad Soyad: ${encodeURIComponent(
      cleanName
    )}%0A• Telefon: ${encodeURIComponent(cleanPhone)}%0A• Talep Edilen İşlem: ${encodeURIComponent(
      selectedService
    )}%0A• Uygun Saat Aralığı: ${encodeURIComponent(selectedSlot)}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const agencyWaText = encodeURIComponent(
    `Merhaba, ${businessName} için hazırlanan 7.500 TL Anahtar Teslim web tasarım demosu hakkında bilgi almak istiyorum.`
  );

  return (
    <div
      className="min-h-screen text-[#0F172A] antialiased selection:bg-[#0284C7]/20 selection:text-[#0F172A]"
      style={{
        background:
          'linear-gradient(165deg, #F0F9FF 0%, #E0F2FE 48%, #F8FAFC 100%)',
      }}
    >
      {/* Dismissible Agency Demo Bar */}
      {showAgencyBar && (
        <div className="sticky top-0 z-50 border-b border-white/20 bg-[#0F172A]/95 text-white backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 sm:text-sm">
            <div className="flex items-center gap-2 font-medium">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#38BDF8] animate-pulse" />
              <span>
                Özel Tasarım Demo: <strong className="font-semibold text-sky-200">{businessName}</strong> · Anahtar Teslim:{' '}
                <strong className="text-white">7.500 TL</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/905457880235?text=${agencyWaText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0284C7] px-3 py-1 text-xs font-semibold text-white transition hover:bg-sky-500"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>0545 788 02 35</span>
              </a>
              <button
                type="button"
                onClick={() => setShowAgencyBar(false)}
                aria-label="Demo çubuğunu kapat"
                className="rounded-full p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ambient Clinical Orbs for Glassmorphism Depth */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-0">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-cyan-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
      </div>

      {/* Main Navigation */}
      <header className="relative z-30 mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/75 px-5 py-3.5 shadow-[0_12px_40px_-15px_rgba(2,132,199,0.12)] backdrop-blur-xl">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7] to-[#0F172A] text-white shadow-md shadow-sky-500/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display-sans text-sm font-bold tracking-tight text-[#0F172A] sm:text-base">
                DF DİŞ GÜNEŞLİ
              </div>
              <div className="text-[11px] font-medium tracking-wide text-[#0284C7]">
                AĞIZ VE DİŞ SAĞLIĞI POLİKLİNİĞİ
              </div>
            </div>
          </a>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
            <a href="#tedaviler" className="transition hover:text-[#0284C7]">
              Tedaviler
            </a>
            <a href="#klinik" className="transition hover:text-[#0284C7]">
              Klinik Standartları
            </a>
            <a href="#yorumlar" className="transition hover:text-[#0284C7]">
              Hasta Yorumları
            </a>
            <a href="#iletisim" className="transition hover:text-[#0284C7]">
              Ulaşım
            </a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={`tel:+90${phoneDisplay.replace(/\D/g, '').slice(-10)}`}
              className="inline-flex items-center gap-2 rounded-xl border border-sky-200 bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#0284C7] hover:text-[#0284C7]"
            >
              <Phone className="h-3.5 w-3.5 text-[#0284C7]" />
              <span>{phoneDisplay}</span>
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                'Merhaba DF Diş Güneşli Polikliniği, muayene randevusu almak istiyorum.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-sky-600/20 transition hover:bg-[#0369A1]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp Randevu</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menüyü aç"
            className="rounded-xl border border-white/60 bg-white/70 p-2 text-[#0F172A] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="mt-2 rounded-2xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur-xl md:hidden">
            <div className="flex flex-col space-y-3 text-sm font-medium text-slate-800">
              <a
                href="#tedaviler"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-sky-50"
              >
                Tedaviler
              </a>
              <a
                href="#klinik"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-sky-50"
              >
                Klinik Standartları
              </a>
              <a
                href="#yorumlar"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-sky-50"
              >
                Hasta Yorumları
              </a>
              <a
                href="#iletisim"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-sky-50"
              >
                Ulaşım & İletişim
              </a>
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={`tel:+90${phoneDisplay.replace(/\D/g, '').slice(-10)}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white py-2.5 text-sm font-semibold text-[#0F172A]"
                >
                  <Phone className="h-4 w-4 text-[#0284C7]" />
                  <span>{phoneDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    'Merhaba DF Diş Güneşli Polikliniği, randevu almak istiyorum.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] py-2.5 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Randevu</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Full-Width Hero with Floating Glass Appointment Card */}
      <section id="top" className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/70 bg-white/75 px-4 py-1.5 text-xs font-semibold text-[#0284C7] shadow-sm backdrop-blur-xl">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>
                Google {googleRating}★ ({reviewCount} Hasta Yorumu) · Güneşli / Bağcılar
              </span>
            </div>

            <h1 className="font-display-sans mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.4rem]">
              Dijital Hassasiyetle{' '}
              <span className="bg-gradient-to-r from-[#0284C7] to-cyan-500 bg-clip-text text-transparent">
                Sağlıklı ve Estetik
              </span>{' '}
              Gülüşler.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              <strong>{businessName}</strong>, Cumhuriyet Caddesi üzerindeki modern kliniğinde
              implantolojiden zirkonyum gülüş tasarımına, ortodontiden lazer beyazlatmaya kadar
              tüm tedavileri ağrısız ve şeffaf planlama ile sunar.
            </p>

            {/* Quick Highlights */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/70 px-4 py-3 backdrop-blur-xl">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#0284C7]" />
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Tam Sterilizasyon</div>
                  <div className="text-[11px] text-slate-500">Avrupa Standartı Otoklav</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/70 px-4 py-3 backdrop-blur-xl">
                <Activity className="h-5 w-5 shrink-0 text-[#0284C7]" />
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">3D Dijital Teşhis</div>
                  <div className="text-[11px] text-slate-500">Hızlı & Net Planlama</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/70 px-4 py-3 backdrop-blur-xl">
                <Heart className="h-5 w-5 shrink-0 text-[#0284C7]" />
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Ağrısız Yaklaşım</div>
                  <div className="text-[11px] text-slate-500">Hasta Odaklı Konfor</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#tedaviler"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:bg-slate-800"
              >
                <span>Tedavileri Keşfet</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`tel:+90${phoneDisplay.replace(/\D/g, '').slice(-10)}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/70 bg-white/75 px-6 py-3.5 text-sm font-semibold text-[#0F172A] backdrop-blur-xl transition hover:border-[#0284C7] hover:text-[#0284C7]"
              >
                <Phone className="h-4 w-4 text-[#0284C7]" />
                <span>Hemen Ara: {phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Floating Glass Appointment Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-[0_24px_60px_-15px_rgba(2,132,199,0.2)] backdrop-blur-xl sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-200/70 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                    Hızlı Online Randevu
                  </span>
                  <h2 className="font-display-sans mt-1 text-xl font-bold text-[#0F172A]">
                    Muayene Saatinizi Seçin
                  </h2>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100/80 text-[#0284C7]">
                  <Calendar className="h-5 w-5" />
                </div>
              </div>

              <form onSubmit={handleAppointmentSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Adınız Soyadınız
                  </label>
                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Örn: Ahmet Yılmaz"
                    className="w-full rounded-xl border border-slate-200/80 bg-white/85 px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Telefon Numaranız
                  </label>
                  <input
                    type="tel"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    className="w-full rounded-xl border border-slate-200/80 bg-white/85 px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    İlgilendiğiniz Tedavi
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full rounded-xl border border-slate-200/80 bg-white/85 px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                  >
                    <option value="İmplant Muayenesi">İmplant Muayenesi</option>
                    <option value="Zirkonyum Kaplama & Gülüş Tasarımı">
                      Zirkonyum Kaplama & Gülüş Tasarımı
                    </option>
                    <option value="Ortodonti (Tel / Şeffaf Plak)">
                      Ortodonti (Tel / Şeffaf Plak)
                    </option>
                    <option value="Diş Beyazlatma & Temizlik">
                      Diş Beyazlatma & Temizlik
                    </option>
                    <option value="Genel Diş Muayenesi / Acil Ağrı">
                      Genel Diş Muayenesi / Acil Ağrı
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Tercih Edilen Saat Aralığı
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          selectedSlot === slot
                            ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-sm'
                            : 'border-slate-200/80 bg-white/75 text-slate-700 hover:border-sky-300'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0284C7] to-sky-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-600/25 transition hover:from-[#0369A1] hover:to-[#0284C7]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp ile Randevu Oluştur</span>
                </button>
                <p className="text-center text-[11px] text-slate-500">
                  Bilgileriniz doğrudan klinik danışma hattımıza ({phoneDisplay}) iletilir.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Treatment Explorer */}
      <section id="tedaviler" className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/75 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7] backdrop-blur-xl">
            <Layers className="h-3.5 w-3.5" />
            <span>İnteraktif Tedavi Rehberi</span>
          </span>
          <h2 className="font-display-sans mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Uzmanlık Alanlarımız ve Süreç Bilgileri
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            Merak ettiğiniz tedaviyi seçerek tahmini işlem süresini, aşamalarını inceleyin ve
            tek tıkla hekim ekibimizden ön bilgi alın.
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="mt-9 flex flex-wrap justify-center gap-2.5">
          {TREATMENTS.map((item) => {
            const isActive = item.id === activeTreatmentId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTreatmentId(item.id)}
                className={`rounded-2xl border px-5 py-3 text-sm font-bold transition-all ${
                  isActive
                    ? 'border-[#0284C7] bg-[#0F172A] text-white shadow-lg shadow-slate-900/15'
                    : 'border-white/70 bg-white/75 text-slate-700 backdrop-blur-xl hover:border-sky-300 hover:text-[#0284C7]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Active Treatment Glass Card */}
        <div className="mt-7 rounded-3xl border border-white/70 bg-white/75 p-6 shadow-[0_24px_60px_-15px_rgba(2,132,199,0.14)] backdrop-blur-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-100/90 px-3 py-1 text-xs font-bold text-[#0284C7]">
                <Zap className="h-3.5 w-3.5" />
                <span>{activeTreatment.badge}</span>
              </div>
              <h3 className="font-display-sans mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                {activeTreatment.name}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-[#0284C7]">
                {activeTreatment.tagline}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {activeTreatment.description}
              </p>

              {/* Process Metrics */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-sky-100 bg-white/80 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Clock className="h-4 w-4 text-[#0284C7]" />
                    <span>Tahmini Süre</span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#0F172A]">
                    {activeTreatment.duration}
                  </div>
                </div>
                <div className="rounded-2xl border border-sky-100 bg-white/80 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Calendar className="h-4 w-4 text-[#0284C7]" />
                    <span>Seans Planı</span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#0F172A]">
                    {activeTreatment.sessions}
                  </div>
                </div>
                <div className="rounded-2xl border border-sky-100 bg-white/80 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-[#0284C7]" />
                    <span>Konfor</span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#0F172A]">
                    {activeTreatment.comfort}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Steps & Direct WhatsApp Consultation */}
            <div className="rounded-2xl border border-white/80 bg-gradient-to-br from-sky-50/90 to-white/90 p-6 lg:col-span-5">
              <h4 className="font-display-sans text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                Tedavi Aşamaları
              </h4>
              <ul className="mt-4 space-y-3.5">
                {activeTreatment.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0284C7] text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="text-sm leading-snug text-slate-700">{step}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-sky-100 pt-5">
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    activeTreatment.whatsappText
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-sky-600/20 transition hover:bg-[#0369A1]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{activeTreatment.name} İçin WhatsApp Danışma</span>
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Standards Bento */}
      <section id="klinik" className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/70 bg-white/75 p-7 backdrop-blur-xl shadow-[0_15px_40px_-15px_rgba(2,132,199,0.1)]">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-[#0284C7]">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="font-display-sans mt-5 text-lg font-bold text-[#0F172A]">
              Şeffaf Tedavi Planlaması
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Muayene sonrasında tüm alternatifler, kullanılacak materyaller ve süreç takvimi
              sürpriz maliyetler olmadan açıkça paylaşılır.
            </p>
          </div>

          <div className="rounded-3xl border border-white/70 bg-white/75 p-7 backdrop-blur-xl shadow-[0_15px_40px_-15px_rgba(2,132,199,0.1)]">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-[#0284C7]">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="font-display-sans mt-5 text-lg font-bold text-[#0F172A]">
              Klinik Hijyen & Konfor
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Her hasta sonrasında tam sterilizasyon protokolü uygulanır; ferah bekleme ve
              tedavi alanlarımızda kendinizi güvende hissedersiniz.
            </p>
          </div>

          <div className="rounded-3xl border border-white/70 bg-white/75 p-7 backdrop-blur-xl shadow-[0_15px_40px_-15px_rgba(2,132,199,0.1)]">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-[#0284C7]">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="font-display-sans mt-5 text-lg font-bold text-[#0F172A]">
              Güneşli Merkez Konum
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Hürriyet Mahallesi, Cumhuriyet Caddesi üzerindeki merkezi konumumuz sayesinde
              Bağcılar ve Güneşli çevresinden kolay ulaşım imkanı.
            </p>
          </div>
        </div>
      </section>

      {/* Patient Reviews */}
      <section id="yorumlar" className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              Hasta Deneyimleri
            </span>
            <h2 className="font-display-sans mt-2 text-3xl font-extrabold text-[#0F172A]">
              Google’da {googleRating}★ Puan ve {reviewCount} Gerçek Yorum
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/75 px-4 py-2.5 text-sm font-bold text-[#0F172A] backdrop-blur-xl">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400" />
              ))}
            </div>
            <span>{googleRating} / 5.0</span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="flex flex-col justify-between rounded-3xl border border-white/70 bg-white/75 p-6 backdrop-blur-xl shadow-[0_15px_40px_-15px_rgba(2,132,199,0.1)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(review.rating)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                    {review.treatment}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  “{review.comment}”
                </p>
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-slate-200/60 pt-4 text-xs font-bold text-[#0F172A]">
                <CheckCircle2 className="h-4 w-4 text-[#0284C7]" />
                <span>{review.name} · Doğrulanmış Hasta</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Location & Contact Glass Section */}
      <section id="iletisim" className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/70 bg-[#0F172A] p-8 text-white shadow-2xl sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                İletişim & Randevu
              </span>
              <h2 className="font-display-sans mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                {businessName}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Diş sağlığınızı ertelemeyin. Ön muayene ve dijital röntgen randevunuz için bize
                telefonla veya WhatsApp üzerinden hemen ulaşabilirsiniz.
              </p>

              <div className="mt-7 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <span className="text-slate-200">{address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-sky-400" />
                  <a
                    href={`tel:+90${phoneDisplay.replace(/\D/g, '').slice(-10)}`}
                    className="font-semibold text-white hover:text-sky-300"
                  >
                    {phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-sky-400" />
                  <span className="text-slate-200">
                    Pazartesi – Cumartesi: 09:30 – 20:00
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-5">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  'Merhaba DF Diş Güneşli Polikliniği, randevu ve bilgi almak istiyorum.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-2xl bg-[#0284C7] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-sky-600/30 transition hover:bg-sky-500"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp’tan Hemen Yazın</span>
              </a>
              <a
                href={`tel:+90${phoneDisplay.replace(/\D/g, '').slice(-10)}`}
                className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <Phone className="h-5 w-5 text-sky-300" />
                <span>Kliniği Ara: {phoneDisplay}</span>
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  address
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <MapPin className="h-4 w-4 text-sky-400" />
                <span>Google Haritalar’da Yol Tarifi Al</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-sky-200/60 bg-white/50 py-6 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} {businessName} · Tüm hakları saklıdır.</span>
          <span>Hürriyet, Cumhuriyet Cd. 21/A, Bağcılar / İstanbul</span>
        </div>
      </footer>
    </div>
  );
}
