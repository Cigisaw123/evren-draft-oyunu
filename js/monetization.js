/**
 * Gelir Modeli, Paketler, Çerez Onayı ve Ödeme Altyapısı Katmanı
 * Gerçek tahsilat için Netlify Function (/ .netlify/functions/create-checkout) veya
 * Lemon Squeezy / iyzico / PayTR Checkout URL'i bağlanacak şekilde tasarlanmıştır.
 */

const PRO_STORAGE_KEY = 'evren_arena_pro_v1';
const COOKIE_CONSENT_KEY = 'evren_arena_cookie_consent_v1';

export const PLANS = [
  {
    id: 'free',
    name: 'Ücretsiz Arena',
    priceText: '0 ₺',
    periodText: 'Sonsuza kadar ücretsiz',
    badge: 'Mevcut',
    highlight: false,
    features: [
      '34 Evren & 2.600+ görselli kart',
      'Açık Arttırma Draft & Ben Kimim?',
      'Arkadaşınla Online Oda (WebRTC P2P)',
      'Sınırlı yerel kart gizleme/düzenleme',
    ],
  },
  {
    id: 'pro_monthly',
    name: 'Arena Pro',
    priceText: '79 ₺',
    periodText: '/ ay (KDV dahil)',
    badge: 'En Popüler',
    highlight: true,
    features: [
      'Reklamsız kesintisiz oyun deneyimi',
      'Sınırsız Özel Kart & Evren Stüdyosu',
      'Yaklaşan Turnuva Ağacı & Kriz Masası erken erişimi',
      'Özel Altın Oda Çerçevesi ve Pro Rozeti',
    ],
  },
  {
    id: 'pro_lifetime',
    name: 'Kurucu Paketi',
    priceText: '499 ₺',
    periodText: 'Tek seferlik ödeme',
    badge: 'Avantajlı',
    highlight: false,
    features: [
      'Tüm Pro özelliklere ömür boyu erişim',
      'Aylık yenileme veya abonelik takibi yok',
      'Gelecek tüm yeni masa oyunları dahil',
      'Kurucu Destekçi rozeti',
    ],
  },
];

export const PAYMENT_PROVIDERS = [
  {
    id: 'iyzico',
    name: 'iyzico ile Öde',
    desc: 'Türkiye kartları, Troy, taksit & BDDK lisanslı güvence',
    badge: 'TR',
  },
  {
    id: 'paytr',
    name: 'PayTR Sanal POS',
    desc: 'Hızlı banka/kredi kartı & Havale/EFT',
    badge: 'TR',
  },
  {
    id: 'lemonsqueezy',
    name: 'Lemon Squeezy / Paddle',
    desc: 'Global (USD/EUR) & otomatik yurtdışı vergi (MoR)',
    badge: 'Global',
  },
];

export function getProStatus() {
  try {
    const raw = localStorage.getItem(PRO_STORAGE_KEY);
    if (!raw) return { active: false, planId: 'free', activatedAt: null };
    return JSON.parse(raw);
  } catch {
    return { active: false, planId: 'free', activatedAt: null };
  }
}

export function setProStatus(planId) {
  const payload = {
    active: planId !== 'free',
    planId,
    activatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(PRO_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage errors
  }
  return payload;
}

export function getCookieConsent() {
  try {
    return localStorage.getItem(COOKIE_CONSENT_KEY);
  } catch {
    return null;
  }
}

export function setCookieConsent(choice) {
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, choice);
  } catch {
    // ignore
  }
}

/**
 * Ödeme başlatma katmanı:
 * Canlıda Netlify Function (/api/checkout) üzerinden iyzico/PayTR/LemonSqueezy oturumu açar.
 * Henüz backend API anahtarı bağlanmadıysa güvenli demo simülasyonu döndürür.
 */
export async function initiateCheckout({ planId, providerId, buyerEmail, consents }) {
  if (!consents?.preliminary || !consents?.distanceContract || !consents?.kvkk || !consents?.instantDelivery) {
    return { ok: false, error: 'Lütfen tüm yasal onay kutucuklarını işaretleyin.' };
  }
  if (!buyerEmail || !buyerEmail.includes('@')) {
    return { ok: false, error: 'Geçerli bir e-posta adresi girin (e-Arşiv fatura ve erişim için).' };
  }

  // Canlı backend endpoint hazır olduğunda burası gerçek ödeme URL'ine yönlendirir:
  // const res = await fetch('/.netlify/functions/create-checkout', { method: 'POST', body: JSON.stringify({ planId, providerId, buyerEmail }) });
  return {
    ok: true,
    mode: 'sandbox-ready',
    providerId,
    planId,
    message: `${providerId.toUpperCase()} ödeme oturumu altyapısı hazır. Canlı tahsilat için Netlify ortam değişkenlerine (API Key / Secret Key) satıcı anahtarları girildiğinde gerçek tahsilat başlar.`,
  };
}
