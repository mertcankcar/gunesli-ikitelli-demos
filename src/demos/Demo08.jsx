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
  Scale,
  Award,
  Menu,
  X,
  ChevronRight,
  Calendar,
  Layers,
} from 'lucide-react';

const PRACTICE_AREAS = [
  {
    id: 'aile',
    title: 'Aile & Boşanma Hukuku',
    shortTitle: 'Aile & Boşanma',
    code: '01 / AİLE HUKUKU',
    headline: 'Anlaşmalı ve Çekişmeli Boşanma Süreçlerinde Hak Odaklı Temsil',
    summary:
      'Bağcılar ve İstanbul genelindeki aile mahkemelerinde; velayet, nafaka, mal paylaşımı ve maddi-manevi tazminat taleplerinizi gizlilik ve hassasiyetle yönetiyoruz.',
    durationHint: 'Anlaşmalı: 1–3 Hafta · Çekişmeli: Sürece Bağlı',
    scope: [
      'Anlaşmalı boşanma protokolü hazırlığı ve tek celsede sonuçlandırma',
      'Çekişmeli boşanma davalarında delil toplama ve kusur tespiti',
      'İştirak, yoksulluk ve tedbir nafakası ile velayet düzenlemeleri',
      'Evlilik birliği mallarının tasfiyesi ve katılma alacağı davaları',
    ],
    steps: [
      {
        step: '01',
        title: 'Gizli Ön Değerlendirme',
        desc: 'Mevcut evlilik durumu, çocukların velayeti ve mal varlığı unsurları hukuki çerçevede analiz edilir.',
      },
      {
        step: '02',
        title: 'Strateji & Protokol Tasarımı',
        desc: 'Anlaşmalı süreçte bağlayıcı protokol hazırlanır; çekişmeli süreçte dilekçe ve delil dosyası kurgulanır.',
      },
      {
        step: '03',
        title: 'Duruşma & Tedbir Takibi',
        desc: 'Geçici velayet, tedbir nafakası ve koruma kararları ivedilikle mahkemeden talep edilir.',
      },
      {
        step: '04',
        title: 'Karar & İnfaz Süreci',
        desc: 'Kesinleşen kararın nüfus ve tapu/icra nezdindeki tescil ve tahsil işlemleri tamamlanır.',
      },
    ],
    waPrefill:
      'Merhaba Gündüz Hukuk Bürosu, Aile & Boşanma Hukuku kapsamında gizli ön görüşme talep ediyorum.',
  },
  {
    id: 'is',
    title: 'İş & Tazminat Hukuku',
    shortTitle: 'İş & Tazminat',
    code: '02 / İŞ HUKUKU',
    headline: 'Kıdem, İhbar, Fazla Mesai ve İşe İade Alacaklarında Net Hesaplama',
    summary:
      'İkitelli, Güneşli ve Bağcılar iş havzasındaki çalışanlar ve işverenler için arabuluculuktan iş mahkemesi aşamasına kadar tüm hak ve alacak süreçlerini titizlikle yürütüyoruz.',
    durationHint: 'Arabuluculuk: 3–4 Hafta · Dava: Bilirkişi Süreci',
    scope: [
      'Kıdem ve ihbar tazminatı ile yıllık izin alacaklarının tahsili',
      'Haklı veya haksız fesih incelemesi ve işe iade davaları',
      'Fazla mesai, UBGT ve hafta tatili alacaklarının ispatı',
      'Zorunlu arabuluculuk görüşmelerinde profesyonel temsil',
    ],
    steps: [
      {
        step: '01',
        title: 'Alacak & Fesih İncelemesi',
        desc: 'SGK hizmet dökümü, bordrolar ve fesih bildirimi incelenerek gerçek alacak kalemleri belirlenir.',
      },
      {
        step: '02',
        title: 'Zorunlu Arabuluculuk Başvurusu',
        desc: 'Dava şartı olan arabuluculuk sürecinde müvekkil lehine en güçlü uzlaşma zemini oluşturulur.',
      },
      {
        step: '03',
        title: 'Dava & Bilirkişi Aşaması',
        desc: 'Anlaşma sağlanamaması halinde iş mahkemesinde dava açılır ve bilirkişi raporları denetlenir.',
      },
      {
        step: '04',
        title: 'Tahsilat & İcra Takibi',
        desc: 'Mahkeme ilamı doğrultusunda kıdem, ihbar ve diğer işçi alacaklarının tahsili sağlanır.',
      },
    ],
    waPrefill:
      'Merhaba Gündüz Hukuk Bürosu, İş & Tazminat Hukuku (kıdem/ihbar/işe iade) hakkında danışmanlık almak istiyorum.',
  },
  {
    id: 'ceza',
    title: 'Ceza Hukuku',
    shortTitle: 'Ceza Hukuku',
    code: '03 / CEZA HUKUKU',
    headline: 'Soruşturma ve Kovuşturma Aşamalarında Etkin Müdafilik',
    summary:
      'İfade ve sorgu aşamasından ağır ceza yargılamalarına kadar özgürlüğü ve lekelenmeme hakkını koruyan, dosya hakimiyetine dayalı savunma stratejisi sunuyoruz.',
    durationHint: '7/24 Acil İfade & Tutukluluk İtiraz Desteği',
    scope: [
      'Emniyet ve savcılık ifade süreçlerinde müdafilik hizmeti',
      'Tutuklama ve adli kontrol kararlarına ivedi itiraz başvuruları',
      'Asliye Ceza ve Ağır Ceza Mahkemelerinde sanık/müşteki vekilliği',
      'İstinaf, temyiz ve infaz hukuku başvurularının hazırlanması',
    ],
    steps: [
      {
        step: '01',
        title: 'Acil Dosya & İfade Müdahalesi',
        desc: 'Soruşturma dosyası incelenir, müvekkilin hakları korunarak ifade ve sorgu süreci yönetilir.',
      },
      {
        step: '02',
        title: 'Delil & Hukuka Aykırılık Analizi',
        desc: 'Toplanan delillerin hukuka uygunluğu denetlenir, lehe tanık ve teknik inceleme talep edilir.',
      },
      {
        step: '03',
        title: 'Esas Hakkında Savunma',
        desc: 'Yargıtay içtihatları ışığında kapsamlı yazılı ve sözlü savunma mahkemeye sunulur.',
      },
      {
        step: '04',
        title: 'Kanun Yolları & İnfaz Takibi',
        desc: 'Karara karşı istinaf ve temyiz başvuruları süresinde yapılarak hak kaybı önlenir.',
      },
    ],
    waPrefill:
      'Merhaba Gündüz Hukuk Bürosu, Ceza Hukuku kapsamında acil hukuki destek ve görüşme talep ediyorum.',
  },
  {
    id: 'gayrimenkul',
    title: 'Gayrimenkul & İcra',
    shortTitle: 'Gayrimenkul & İcra',
    code: '04 / GAYRİMENKUL & İCRA',
    headline: 'Kira Tahliye, Tapu Uyuşmazlıkları ve Alacak Tahsilatı',
    summary:
      'Bağcılar ve çevre ilçelerdeki kira tespit, tahliye, ortaklığın giderilmesi ve ticari alacakların icra takibi süreçlerinde hızlı ve sonuç odaklı hukuki çözüm üretiyoruz.',
    durationHint: 'İcra Takibi: Aynı Gün · Kira Arabuluculuğu: Zorunlu',
    scope: [
      'Kira uyarlama, kira tespiti ve tahliye davalarının yürütülmesi',
      'Tapu iptal, tescil ve ortaklığın giderilmesi (izale-i şuyu) davaları',
      'Çek, senet ve fatura alacakları için ilamlı/ilamsız icra takibi',
      'Kat karşılığı inşaat ve gayrimenkul satış vaadi sözleşmeleri',
    ],
    steps: [
      {
        step: '01',
        title: 'Sözleşme & Tapu Tetkiki',
        desc: 'Kira kontratı, tapu kaydı veya kambiyo senedi üzerindeki hukuki geçerlilik ve süreler incelenir.',
      },
      {
        step: '02',
        title: 'İhtarname & Zorunlu Arabuluculuk',
        desc: 'Yasal ihtarnameler noter kanalıyla çekilir, kira uyuşmazlıklarında arabuluculuk süreci başlatılır.',
      },
      {
        step: '03',
        title: 'İcra Takibi veya Dava Açılışı',
        desc: 'Tahliye veya alacak tahsili için yetkili icra dairesi ve sulh/asliye hukuk mahkemesine başvurulur.',
      },
      {
        step: '04',
        title: 'Haciz, Tahliye & Tescil',
        desc: 'Alacağın tahsili, taşınmazın tahliyesi veya tapu tescil işlemleri fiilen sonuçlandırılır.',
      },
    ],
    waPrefill:
      'Merhaba Gündüz Hukuk Bürosu, Gayrimenkul / Kira / İcra Hukuku hakkında görüşmek istiyorum.',
  },
];

const CONSULTATION_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Mutlak Gizlilik Esası',
    desc: 'Avukatlık Kanunu gereği paylaşılan tüm bilgi ve belgeler sır saklama yükümlülüğü altındadır.',
  },
  {
    icon: Scale,
    title: 'Dosya Odaklı Strateji',
    desc: 'Her dava, güncel Yargıtay içtihatları ve somut delil analiziyle sıfırdan kurgulanır.',
  },
  {
    icon: Clock,
    title: 'Şeffaf Süreç Raporlama',
    desc: 'Duruşma, tebligat ve dosya aşamaları müvekkillerimize düzenli ve anlaşılır şekilde aktarılır.',
  },
];

const REVIEWS = [
  {
    author: 'Murat K.',
    area: 'İş Hukuku Müvekkili',
    text: 'Kıdem ve fazla mesai alacaklarım için başvurdum. Arabuluculuk aşamasından itibaren süreci çok net yönettiler, hakkımızı eksiksiz aldık.',
  },
  {
    author: 'Elif S.',
    area: 'Aile Hukuku Müvekkili',
    text: 'Zorlu boşanma sürecimde hem hukuki bilgileri hem de sakin yaklaşımlarıyla büyük güven verdiler. Bağcılar merkezde ulaşımı da çok kolay.',
  },
  {
    author: 'Hasan T.',
    area: 'Ceza & İcra Danışmanlığı',
    text: 'Dosyamıza olan hakimiyetleri ve her sorumuza hızlı dönüş yapmaları sayesinde süreci kayıpsız atlattık. Kesinlikle tavsiye ederim.',
  },
];

export default function Demo08({ lead }) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAreaId, setActiveAreaId] = useState('aile');

  // Confidential consultation form state
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('Aile & Boşanma Hukuku');
  const [urgency, setUrgency] = useState('Ön Görüşme & Danışmanlık');
  const [briefNote, setBriefNote] = useState('');

  const businessName = lead?.name || 'Gündüz Hukuk Bürosu';
  const bizPhoneDisplay = '0534 079 51 75';
  const bizPhoneTel = 'tel:+905340795175';
  const bizWaNumber = '905340795175';
  const bizAddress = 'Demirkapı, İnönü Cd. No: 62, 34200 Bağcılar/İstanbul';

  const activeArea =
    PRACTICE_AREAS.find((item) => item.id === activeAreaId) || PRACTICE_AREAS[0];

  const handleConfidentialSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `Merhaba ${businessName}, web siteniz üzerinden gizli ön görüşme talebi iletiyorum.`,
      `• Ad Soyad: ${clientName.trim() || 'Belirtilmedi'}`,
      `• İletişim: ${clientPhone.trim() || 'Belirtilmedi'}`,
      `• Hukuki Alan: ${selectedTopic}`,
      `• Talep Türü: ${urgency}`,
      briefNote.trim() ? `• Kısa Özet: ${briefNote.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${bizWaNumber}?text=${encodeURIComponent(lines)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B132B] selection:bg-[#B48A3E]/25 selection:text-[#0B132B]">
      {/* Agency Demo Top Bar (Dismissible) */}
      {bannerVisible && (
        <div className="sticky top-0 z-50 border-b border-[#B48A3E]/30 bg-[#070D1F] text-[#F8FAFC]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#B48A3E]" />
              <span className="font-medium tracking-wide text-slate-200">
                Özel Tasarım Demo:{' '}
                <strong className="text-white">Gündüz Hukuk Bürosu</strong> ·
                Anahtar Teslim:{' '}
                <strong className="text-[#D4AF63]">7.500 TL</strong>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/905457880235?text=${encodeURIComponent(
                  'Merhaba, Gündüz Hukuk Bürosu için hazırlanan 7.500 TL anahtar teslim web tasarım demosu hakkında bilgi almak istiyorum.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-[#B48A3E] px-2.5 py-1 font-semibold text-[#0B132B] transition hover:bg-[#c99d4b]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>0545 788 02 35</span>
              </a>
              <button
                type="button"
                onClick={() => setBannerVisible(false)}
                aria-label="Demo çubuğunu kapat"
                className="rounded p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Authority Info Strip */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs text-slate-600 sm:px-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#B48A3E]" />
              <span>{bizAddress}</span>
            </span>
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <Star className="h-3.5 w-3.5 fill-[#B48A3E] text-[#B48A3E]" />
              <strong className="text-[#0B132B]">5.0★</strong>
              <span>(4 Google Müvekkil Değerlendirmesi)</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-slate-500 sm:inline">
              Hafta İçi: 09:00 – 18:30
            </span>
            <a
              href={bizPhoneTel}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0B132B] transition hover:text-[#B48A3E]"
            >
              <Phone className="h-3.5 w-3.5 text-[#B48A3E]" />
              <span>{bizPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded border border-[#B48A3E]/40 bg-[#0B132B] text-[#B48A3E] shadow-sm">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display-serif block text-xl font-bold tracking-tight text-[#0B132B] sm:text-2xl">
                GÜNDÜZ HUKUK BÜROSU
              </span>
              <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#B48A3E] uppercase">
                Avukatlık &amp; Hukuki Danışmanlık
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 lg:flex">
            <button
              type="button"
              onClick={() => scrollToSection('uzmanlik')}
              className="transition hover:text-[#0B132B]"
            >
              Çalışma Alanları
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('yaklasim')}
              className="transition hover:text-[#0B132B]"
            >
              Hukuki Yaklaşım
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('yorumlar')}
              className="transition hover:text-[#0B132B]"
            >
              Müvekkil Görüşleri
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('iletisim')}
              className="transition hover:text-[#0B132B]"
            >
              Randevu &amp; İletişim
            </button>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={bizPhoneTel}
              className="inline-flex items-center gap-2 rounded border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#0B132B] transition hover:border-[#0B132B] hover:bg-slate-50"
            >
              <Phone className="h-4 w-4 text-[#B48A3E]" />
              <span>{bizPhoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('iletisim')}
              className="inline-flex items-center gap-2 rounded bg-[#0B132B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#162244]"
            >
              <span>Gizli Ön Görüşme</span>
              <ArrowRight className="h-4 w-4 text-[#B48A3E]" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menüyü aç/kapat"
            className="inline-flex items-center justify-center rounded border border-slate-200 p-2 text-[#0B132B] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <button
                type="button"
                onClick={() => scrollToSection('uzmanlik')}
                className="rounded px-2 py-2 text-left hover:bg-slate-50"
              >
                Çalışma Alanları
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('yaklasim')}
                className="rounded px-2 py-2 text-left hover:bg-slate-50"
              >
                Hukuki Yaklaşım
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('yorumlar')}
                className="rounded px-2 py-2 text-left hover:bg-slate-50"
              >
                Müvekkil Görüşleri
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('iletisim')}
                className="rounded px-2 py-2 text-left hover:bg-slate-50"
              >
                Randevu &amp; İletişim
              </button>
              <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
                <a
                  href={bizPhoneTel}
                  className="inline-flex items-center justify-center gap-2 rounded border border-slate-300 px-4 py-2.5 font-semibold text-[#0B132B]"
                >
                  <Phone className="h-4 w-4 text-[#B48A3E]" />
                  <span>Hemen Ara: {bizPhoneDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${bizWaNumber}?text=${encodeURIComponent(
                    'Merhaba Gündüz Hukuk Bürosu, hukuki danışmanlık için randevu talep ediyorum.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded bg-[#0B132B] px-4 py-2.5 font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#B48A3E]" />
                  <span>WhatsApp Gizli Danışma</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Left-Aligned Formal Authority Hero */}
      <section
        id="hero"
        className="relative overflow-hidden bg-[#0B132B] text-[#F8FAFC]"
      >
        {/* Subtle Architectural Grid & Brass Accent Glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #B48A3E 1px, transparent 1px), linear-gradient(to bottom, #B48A3E 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        <div className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#B48A3E]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left Formal Authority Column */}
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#B48A3E]/40 bg-[#B48A3E]/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#E2C285] uppercase">
                <Award className="h-3.5 w-3.5 text-[#B48A3E]" />
                <span>Bağcılar / İstanbul · 5.0★ Müvekkil Memnuniyeti</span>
              </div>

              <h1 className="font-display-serif text-4xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                Haklarınızı Koruyan{' '}
                <span className="text-[#D4AF63]">Kararlı Temsil</span>,
                Güvenilir Hukuki Strateji.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                <strong className="font-semibold text-white">
                  Gündüz Hukuk Bürosu
                </strong>{' '}
                olarak; Bağcılar merkezli ofisimizde{' '}
                <span className="text-slate-100">Boşanma &amp; Aile Hukuku</span>,{' '}
                <span className="text-slate-100">İş &amp; Tazminat Hukuku</span>{' '}
                ve <span className="text-slate-100">Ceza Hukuku</span> başta
                olmak üzere tüm uyuşmazlıklarda mevzuata hakim, şeffaf ve sonuç
                odaklı avukatlık hizmeti sunuyoruz.
              </p>

              {/* Hero CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/${bizWaNumber}?text=${encodeURIComponent(
                    'Merhaba Gündüz Hukuk Bürosu, hukuki durumum hakkında gizli ön görüşme talep ediyorum.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded bg-[#B48A3E] px-6 py-3.5 text-sm font-bold text-[#0B132B] shadow-lg shadow-[#B48A3E]/15 transition hover:bg-[#c89c4d]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp ile Gizli Ön Görüşme</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={bizPhoneTel}
                  className="inline-flex items-center gap-2.5 rounded border border-slate-600 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#B48A3E] hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-[#B48A3E]" />
                  <span>Direkt Ara: {bizPhoneDisplay}</span>
                </a>
              </div>

              {/* Consultation Pillars Strip */}
              <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
                {CONSULTATION_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="space-y-2">
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF63]">
                        <Icon className="h-4 w-4 text-[#B48A3E]" />
                        <span>{pillar.title}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-400">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Formal Authority Card */}
            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#B48A3E]/30 bg-[#111C3D]/90 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B48A3E] uppercase">
                      Büro Künyesi
                    </span>
                    <h2 className="font-display-serif mt-1 text-2xl font-bold text-white">
                      Doğrudan İletişim &amp; Konum
                    </h2>
                  </div>
                  <div className="flex items-center gap-1 rounded bg-[#B48A3E]/15 px-2.5 py-1 text-xs font-bold text-[#D4AF63]">
                    <Star className="h-3.5 w-3.5 fill-[#B48A3E] text-[#B48A3E]" />
                    <span>5.0 / 5.0</span>
                  </div>
                </div>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#B48A3E]/30 bg-[#0B132B] text-[#B48A3E]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Ofis Adresi
                      </span>
                      <p className="mt-0.5 leading-relaxed text-slate-100">
                        {bizAddress}
                      </p>
                      <span className="mt-1 inline-block text-xs text-[#D4AF63]">
                        Bağcılar Meydan &amp; İnönü Caddesi Üzeri
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#B48A3E]/30 bg-[#0B132B] text-[#B48A3E]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Danışma &amp; Randevu Hattı
                      </span>
                      <a
                        href={bizPhoneTel}
                        className="mt-0.5 block text-lg font-bold text-white transition hover:text-[#D4AF63]"
                      >
                        {bizPhoneDisplay}
                      </a>
                      <span className="text-xs text-slate-400">
                        Acil ceza ve ifade süreçlerinde öncelikli dönüş
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#B48A3E]/30 bg-[#0B132B] text-[#B48A3E]">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Başlıca Uzmanlıklar
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {[
                          'Boşanma Avukatı',
                          'İş Hukuku',
                          'Ceza Avukatı',
                          'Kira & İcra',
                        ].map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('uzmanlik')}
                    className="flex w-full items-center justify-between rounded bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                  >
                    <span>Dava Sürecinizi Adım Adım İnceleyin</span>
                    <ChevronRight className="h-4 w-4 text-[#B48A3E]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Practice Area Router */}
      <section id="uzmanlik" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-[0.2em] text-[#B48A3E] uppercase">
              İnteraktif Hukuki Süreç Rehberi
            </span>
            <h2 className="font-display-serif mt-2 text-3xl font-bold text-[#0B132B] sm:text-4xl">
              Çalışma Alanlarımız &amp; Dava Yol Haritası
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Hukuki uyuşmazlığınızın türünü seçerek Gündüz Hukuk Bürosu’nun
              uyguladığı standart dava adımlarını ve kapsamını inceleyebilirsiniz.
            </p>
          </div>

          {/* Router Tabs */}
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PRACTICE_AREAS.map((area) => {
              const isActive = area.id === activeArea.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => {
                    setActiveAreaId(area.id);
                    setSelectedTopic(area.title);
                  }}
                  className={`group flex flex-col items-start rounded-lg border p-4 text-left transition-all ${
                    isActive
                      ? 'border-[#0B132B] bg-[#0B132B] text-white shadow-lg shadow-[#0B132B]/15'
                      : 'border-slate-200 bg-white text-[#0B132B] hover:border-[#B48A3E]/60 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`text-[11px] font-bold tracking-wider uppercase ${
                      isActive ? 'text-[#D4AF63]' : 'text-[#B48A3E]'
                    }`}
                  >
                    {area.code}
                  </span>
                  <span className="font-display-serif mt-1.5 text-xl font-bold">
                    {area.title}
                  </span>
                  <span
                    className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
                      isActive
                        ? 'text-slate-300'
                        : 'text-slate-500 group-hover:text-[#0B132B]'
                    }`}
                  >
                    <span>Süreci Görüntüle</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Practice Area Detail Panel */}
          <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="grid lg:grid-cols-12">
              {/* Left Summary & Scope */}
              <div className="border-b border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
                <div className="inline-flex items-center gap-2 rounded border border-[#B48A3E]/30 bg-[#B48A3E]/10 px-3 py-1 text-xs font-semibold text-[#8A6623]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{activeArea.durationHint}</span>
                </div>

                <h3 className="font-display-serif mt-4 text-2xl font-bold text-[#0B132B] sm:text-3xl">
                  {activeArea.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {activeArea.summary}
                </p>

                <div className="mt-6 space-y-3 border-t border-slate-200 pt-6">
                  <span className="block text-xs font-bold tracking-wider text-[#0B132B] uppercase">
                    Başlıca Hizmet Kapsamı
                  </span>
                  {activeArea.scope.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B48A3E]" />
                      <span className="text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={`https://wa.me/${bizWaNumber}?text=${encodeURIComponent(
                      activeArea.waPrefill
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded bg-[#0B132B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#162244]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#B48A3E]" />
                    <span>{activeArea.shortTitle} İçin WhatsApp Danışma</span>
                  </a>
                  <a
                    href={bizPhoneTel}
                    className="inline-flex items-center justify-center gap-2 rounded border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B132B] transition hover:border-[#0B132B]"
                  >
                    <Phone className="h-4 w-4 text-[#B48A3E]" />
                    <span>{bizPhoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Right 4-Step Legal Process */}
              <div className="p-6 sm:p-8 lg:col-span-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[#B48A3E] uppercase">
                      Standart İşleyiş
                    </span>
                    <h4 className="font-display-serif text-2xl font-bold text-[#0B132B]">
                      4 Adımda Hukuki Süreç Yönetimi
                    </h4>
                  </div>
                  <Scale className="hidden h-6 w-6 text-slate-300 sm:block" />
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {activeArea.steps.map((s) => (
                    <div
                      key={s.step}
                      className="rounded-lg border border-slate-200/90 bg-[#F8FAFC]/70 p-5 transition hover:border-[#B48A3E]/50 hover:bg-white"
                    >
                      <span className="font-display-serif text-2xl font-bold text-[#B48A3E]">
                        {s.step}
                      </span>
                      <h5 className="mt-1 text-base font-bold text-[#0B132B]">
                        {s.title}
                      </h5>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {s.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between rounded-lg border border-[#B48A3E]/25 bg-[#0B132B]/[0.03] px-4 py-3 text-xs text-slate-600">
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#B48A3E]" />
                    <span>
                      Tüm görüşmeler Avukatlık Meslek Kuralları çerçevesinde gizli
                      tutulur.
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose / Authority Approach */}
      <section
        id="yaklasim"
        className="border-y border-slate-200 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-[0.2em] text-[#B48A3E] uppercase">
                Neden Gündüz Hukuk Bürosu?
              </span>
              <h2 className="font-display-serif mt-2 text-3xl font-bold text-[#0B132B] sm:text-4xl">
                Bağcılar’da Ulaşılabilir, Titiz ve İlkeli Avukatlık
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Hukuki süreçler yalnızca kanun maddelerinden ibaret değildir;
                doğru zamanlama, güçlü delil yönetimi ve müvekkille kurulan
                şeffaf iletişim davanın seyrini belirler.
              </p>
              <div className="mt-6 flex items-center gap-6 border-t border-slate-100 pt-6">
                <div>
                  <span className="font-display-serif block text-3xl font-bold text-[#0B132B]">
                    5.0★
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    Google Puanı (4 Yorum)
                  </span>
                </div>
                <div className="h-10 w-px bg-slate-200" />
                <div>
                  <span className="font-display-serif block text-3xl font-bold text-[#0B132B]">
                    %100
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    Gizlilik &amp; Sır Saklama
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  title: 'Bakırköy & İstanbul Adliyelerine Yakınlık',
                  desc: 'Demirkapı İnönü Caddesi üzerindeki merkezi konumumuz sayesinde adliye ve icra dairelerindeki işlemler hızla takip edilir.',
                },
                {
                  title: 'Net Ücret & Masraf Bilgilendirmesi',
                  desc: 'Sürece başlamadan önce vekalet ücreti ve yargılama giderleri konusunda sürprizsiz, yazılı bilgilendirme yapılır.',
                },
                {
                  title: 'Birebir Avukat İletişimi',
                  desc: 'Dosyanızın durumunu öğrenmek için haftalarca beklemezsiniz; kritik aşamalarda doğrudan bilgilendirilirsiniz.',
                },
                {
                  title: 'Önleyici Hukuk Danışmanlığı',
                  desc: 'Dava açılmadan önce sulh, arabuluculuk ve ihtarname yollarıyla en hızlı ve ekonomik çözüm araştırılır.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-5"
                >
                  <div className="mb-2 h-1 w-8 rounded bg-[#B48A3E]" />
                  <h3 className="text-base font-bold text-[#0B132B]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section id="yorumlar" className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#B48A3E] uppercase">
                Müvekkil Deneyimleri
              </span>
              <h2 className="font-display-serif mt-2 text-3xl font-bold text-[#0B132B] sm:text-4xl">
                Google’da 5.0★ Müvekkil Memnuniyeti
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0B132B] shadow-xs">
              <div className="flex items-center gap-0.5 text-[#B48A3E]">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[#B48A3E] text-[#B48A3E]"
                  />
                ))}
              </div>
              <span>5.0 · 4 Doğrulanmış Yorum</span>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <article
                key={review.author}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-[#B48A3E]">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#B48A3E] text-[#B48A3E]"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{review.text}”
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <span className="block text-sm font-bold text-[#0B132B]">
                    {review.author}
                  </span>
                  <span className="text-xs text-slate-500">{review.area}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Confidential Consultation Form & Contact */}
      <section
        id="iletisim"
        className="bg-[#0B132B] py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-[0.2em] text-[#B48A3E] uppercase">
                Gizli Ön Görüşme &amp; Randevu
              </span>
              <h2 className="font-display-serif mt-2 text-3xl font-bold text-white sm:text-4xl">
                Hukuki Durumunuzu Güvenle Paylaşın
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Ofisimizde yüz yüze veya telefon/WhatsApp üzerinden ön görüşme
                randevusu oluşturabilirsiniz. Formu doldurduğunuzda talebiniz
                doğrudan büromuzun resmi WhatsApp hattına iletilir.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/10 pt-8 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B48A3E]" />
                  <div>
                    <span className="block font-semibold text-white">
                      Gündüz Hukuk Bürosu
                    </span>
                    <span className="text-slate-300">{bizAddress}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#B48A3E]" />
                  <div>
                    <span className="block font-semibold text-white">
                      Telefon &amp; WhatsApp
                    </span>
                    <a
                      href={bizPhoneTel}
                      className="text-[#D4AF63] hover:underline"
                    >
                      {bizPhoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#B48A3E]" />
                  <div>
                    <span className="block font-semibold text-white">
                      Çalışma Saatleri
                    </span>
                    <span className="text-slate-300">
                      Pazartesi – Cuma: 09:00 – 18:30 (Randevu ile Cumartesi)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive WhatsApp Consultation Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleConfidentialSubmit}
                className="rounded-xl border border-[#B48A3E]/30 bg-[#111C3D] p-6 shadow-2xl sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="font-display-serif text-2xl font-bold text-white">
                    Gizli Ön Değerlendirme Formu
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF63]">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Gizli İletişim</span>
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="clientName"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Adınız Soyadınız
                    </label>
                    <input
                      id="clientName"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Örn: Ahmet Yılmaz"
                      className="w-full rounded border border-white/15 bg-[#0B132B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#B48A3E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="clientPhone"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Telefon Numaranız
                    </label>
                    <input
                      id="clientPhone"
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="w-full rounded border border-white/15 bg-[#0B132B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#B48A3E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="selectedTopic"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Hukuki Konu
                    </label>
                    <select
                      id="selectedTopic"
                      value={selectedTopic}
                      onChange={(e) => setSelectedTopic(e.target.value)}
                      className="w-full rounded border border-white/15 bg-[#0B132B] px-3.5 py-2.5 text-sm text-white focus:border-[#B48A3E] focus:outline-none"
                    >
                      {PRACTICE_AREAS.map((area) => (
                        <option key={area.id} value={area.title}>
                          {area.title}
                        </option>
                      ))}
                      <option value="Diğer Hukuki Danışmanlık">
                        Diğer Hukuki Danışmanlık
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="urgency"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Görüşme Tercihi
                    </label>
                    <select
                      id="urgency"
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value)}
                      className="w-full rounded border border-white/15 bg-[#0B132B] px-3.5 py-2.5 text-sm text-white focus:border-[#B48A3E] focus:outline-none"
                    >
                      <option value="Ofiste Yüz Yüze Randevu">
                        Ofiste Yüz Yüze Randevu
                      </option>
                      <option value="Ön Görüşme & Danışmanlık">
                        Telefon / WhatsApp Ön Görüşme
                      </option>
                      <option value="Acil Dava / İfade Süreci">
                        Acil Dava / İfade Süreci
                      </option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="briefNote"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Kısa Özet (Opsiyonel)
                  </label>
                  <textarea
                    id="briefNote"
                    rows={3}
                    value={briefNote}
                    onChange={(e) => setBriefNote(e.target.value)}
                    placeholder="Durumunuzu kısaca özetleyebilirsiniz (gizli tutulacaktır)..."
                    className="w-full rounded border border-white/15 bg-[#0B132B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#B48A3E] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded bg-[#B48A3E] px-6 py-3.5 text-sm font-bold text-[#0B132B] transition hover:bg-[#c89c4d]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Üzerinden Gizli Randevu Oluştur</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#070D1F] py-8 text-xs text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-[#B48A3E]" />
            <span className="font-semibold text-slate-200">
              Gündüz Hukuk Bürosu
            </span>
            <span>· Demirkapı, İnönü Cd. No: 62, Bağcılar/İstanbul</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={bizPhoneTel}
              className="text-slate-300 transition hover:text-[#D4AF63]"
            >
              {bizPhoneDisplay}
            </a>
            <span>·</span>
            <span>© {new Date().getFullYear()} Tüm Hakları Saklıdır</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
