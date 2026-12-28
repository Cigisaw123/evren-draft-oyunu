/**
 * Yasal Metinler, Kurumsal Künye ve İletişim Şablonları
 * Not: Canlı ödeme (iyzico / PayTR) başvurusu öncesi [DOLDURULACAK] alanları kendi resmi bilgilerinizle güncelleyin.
 */

export const SELLER_INFO = {
  brandName: 'Evren Arena',
  legalTitle: '[Şirket Unvanı veya Ad Soyad — DOLDURULACAK]',
  taxOfficeAndNo: '[Vergi Dairesi / VKN veya TCKN — DOLDURULACAK]',
  mersisOrKep: '[MERSİS No / KEP Adresi (varsa) — DOLDURULACAK]',
  address: '[Açık İşletme / Tebligat Adresi — DOLDURULACAK]',
  email: 'destek@evrenarena.com',
  phone: '[+90 5XX XXX XX XX — DOLDURULACAK]',
  domain: 'https://evren-draft-oyunu.netlify.app',
  lastUpdated: '28.12.2026',
};

export const LEGAL_DOCS = {
  hakkimizda: {
    title: 'Hakkımızda',
    subtitle: `${SELLER_INFO.brandName} — İki Kişilik Evren & Strateji Oyun Platformu`,
    html: `
      <p><strong>${SELLER_INFO.brandName}</strong>, popüler kültür, sinema, müzik, spor, gastronomi ve genel kültür temalı 34 farklı evrende 2.600'den fazla görselli kartla oynanan yeni nesil bir iki oyunculu masa ve strateji oyun platformudur.</p>
      <h4>Misyonumuz</h4>
      <p>Arkadaşlarınla ister yan yana ister farklı şehirlerden tek bir oda koduyla bağlanarak; <em>Açık Arttırma Draft</em>, <em>Ben Kimim?</em> ve yakında eklenecek yeni parti oyunlarını reklamsız, hızlı ve adil bir arayüzde oynamanı sağlamak.</p>
      <h4>Neler Sunuyoruz?</h4>
      <ul>
        <li>34 farklı evrende 2.600+ özenle derlenmiş karakter, eser ve öğe kartı</li>
        <li>Şifre veya üyelik zorunluluğu olmadan anlık Peer-to-Peer (WebRTC) online oda kurma</li>
        <li>Kullanıcıların kendi özel kartlarını ekleyip düzenleyebildiği Kart Stüdyosu</li>
      </ul>
    `,
  },

  iletisim: {
    title: 'İletişim ve Satıcı Künyesi',
    subtitle: '6563 sayılı ETK ve Ödeme Kuruluşları (iyzico / PayTR) Mevzuatına Uygun Künye',
    html: `
      <div class="legal-info-box">
        <p><strong>Marka / Platform Adı:</strong> ${SELLER_INFO.brandName}</p>
        <p><strong>Ticari Unvan / İşletme Sahibi:</strong> ${SELLER_INFO.legalTitle}</p>
        <p><strong>Vergi Dairesi & VKN:</strong> ${SELLER_INFO.taxOfficeAndNo}</p>
        <p><strong>MERSİS / KEP:</strong> ${SELLER_INFO.mersisOrKep}</p>
        <p><strong>Adres:</strong> ${SELLER_INFO.address}</p>
        <p><strong>E-Posta:</strong> <a href="mailto:${SELLER_INFO.email}">${SELLER_INFO.email}</a></p>
        <p><strong>Telefon:</strong> ${SELLER_INFO.phone}</p>
        <p><strong>Web Adresi:</strong> ${SELLER_INFO.domain}</p>
      </div>
      <p class="hint">Not: Sanal POS (iyzico / PayTR) başvurusu yapmadan önce köşeli parantez içindeki alanları resmi şirket/şahıs işletmesi bilgilerinizle doldurmanız gerekir.</p>
      <form id="contact-quick-form" class="legal-contact-form">
        <h4>Bize Ulaşın</h4>
        <input type="text" id="contact-name" required placeholder="Adınız Soyadınız" />
        <input type="email" id="contact-email" required placeholder="E-posta Adresiniz" />
        <textarea id="contact-msg" rows="3" required placeholder="Mesajınız, öneriniz veya destek talebiniz..."></textarea>
        <button type="submit" class="btn-primary">Mesajı Gönder</button>
        <div id="contact-status" class="hint"></div>
      </form>
    `,
  },

  kvkk: {
    title: 'Gizlilik Politikası ve KVKK Aydınlatma Metni',
    subtitle: `Son Güncelleme: ${SELLER_INFO.lastUpdated}`,
    html: `
      <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, veri sorumlusu sıfatıyla <strong>${SELLER_INFO.legalTitle}</strong> olarak kişisel verilerinizi aşağıda açıklanan kapsamda işlemekteyiz.</p>
      <h4>1. İşlenen Kişisel Veriler</h4>
      <ul>
        <li><strong>Kimlik ve İletişim Bilgileri:</strong> Pro üyelik veya destek talebi sırasında iletilen ad, soyad, e-posta adresi ve fatura bilgileri.</li>
        <li><strong>İşlem ve Güvenlik Bilgileri:</strong> IP adresi, tarayıcı bilgisi, çerez tercihleri ve ödeme sağlayıcıdan dönen işlem referans numarası.</li>
        <li><strong>Kart Bilgileri:</strong> Kredi/banka kartı bilgileriniz <strong>hiçbir şekilde sunucularımızda saklanmaz</strong>; PCI-DSS uyumlu ödeme kuruluşu (iyzico / PayTR / Lemon Squeezy) altyapısında işlenir.</li>
      </ul>
      <h4>2. İşleme Amaçları ve Hukuki Sebepler</h4>
      <p>Verileriniz; dijital abonelik/ürün tesliminin sağlanması, yasal faturalandırma yükümlülüklerinin yerine getirilmesi (e-Arşiv / e-Fatura), kullanıcı desteğinin sunulması ve site güvenliğinin sağlanması amaçlarıyla işlenir.</p>
      <h4>3. Haklarınız</h4>
      <p>KVKK'nın 11. maddesi kapsamındaki tüm taleplerinizi <a href="mailto:${SELLER_INFO.email}">${SELLER_INFO.email}</a> adresine iletebilirsiniz.</p>
    `,
  },

  'mesafeli-satis': {
    title: 'Mesafeli Satış Sözleşmesi & Ön Bilgilendirme Formu',
    subtitle: '6502 Sayılı Tüketicinin Korunması Hakkında Kanun Uyarınca',
    html: `
      <h4>1. Taraflar</h4>
      <p><strong>Satıcı:</strong> ${SELLER_INFO.legalTitle} — ${SELLER_INFO.address} (${SELLER_INFO.email})<br/>
      <strong>Alıcı:</strong> Platform üzerinden dijital paket veya abonelik satın alan kullanıcı.</p>
      <h4>2. Sözleşmenin Konusu ve Dijital İçerik</h4>
      <p>İşbu sözleşme, Alıcı'nın ${SELLER_INFO.brandName} web sitesi üzerinden elektronik ortamda siparişini verdiği dijital üyelik/ek özellik paketinin (Arena Pro Aylık veya Ömür Boyu Kurucu Paketi) satışı ve anında ifasına ilişkin hak ve yükümlülükleri düzenler.</p>
      <h4>3. Ödeme ve Teslimat (Anında İfa)</h4>
      <p>Ödeme işlemi lisanslı ödeme kuruluşu aracılığıyla tamamlandığı anda dijital haklar Alıcı hesabına/oturumuna anında tanımlanır. Fiziksel kargo gönderimi yapılmaz.</p>
      <h4>4. Otomatik Yenileme (Aboneliklerde)</h4>
      <p>6502 sayılı Kanun m.52 uyarınca aylık aboneliklerde otomatik yenileme yalnızca Alıcı'nın açık onayı ile aktif edilir; Alıcı dilediği zaman tek tıkla yenilemeyi durdurabilir.</p>
      <h4>5. Cayma Hakkı İstisnası (Madde 15/1-ğ)</h4>
      <p>Mesafeli Sözleşmeler Yönetmeliği'nin 15/1-ğ maddesi uyarınca; <em>elektronik ortamda anında ifa edilen hizmetler veya tüketiciye anında teslim edilen gayrimaddi mallara ilişkin sözleşmelerde</em>, Alıcı'nın açık onayı ile ifaya başlanması halinde cayma hakkı kullanılamaz.</p>
    `,
  },

  'iade-kosullari': {
    title: 'İptal, İade ve Abonelik Koşulları',
    subtitle: 'Şeffaf İptal ve Destek Politikası',
    html: `
      <h4>1. Abonelik İptali</h4>
      <p>Aylık Arena Pro aboneliğinizi hesap/paket panelinizden veya <a href="mailto:${SELLER_INFO.email}">${SELLER_INFO.email}</a> adresine yazarak dilediğiniz an iptal edebilirsiniz. İptal sonrası mevcut dönem sonuna kadar Pro haklarınız devam eder ve sonraki dönem çekim yapılmaz.</p>
      <h4>2. Dijital İçerik İade Şartları</h4>
      <p>Dijital paketler ödeme onayıyla birlikte anında aktif edildiğinden, Mesafeli Sözleşmeler Yönetmeliği m.15/1-ğ kapsamında kural olarak cayma hakkı dışındadır. Ancak teknik bir aksaklık nedeniyle hizmetin hiç sunulamaması veya mükerrer çekim yapılması durumunda <strong>14 gün içinde</strong> tam ücret iadesi yapılır.</p>
      <h4>3. İade Süreci</h4>
      <p>Onaylanan iadeler, ödemenin yapıldığı kart veya hesaba ödeme kuruluşunun (iyzico / PayTR) prosedürüne göre 2–7 iş günü içinde yansıtılır.</p>
    `,
  },

  'cerez-politikasi': {
    title: 'Çerez (Cookie) Politikası',
    subtitle: 'Yerel Depolama, Analitik ve Reklam Tercihleri',
    html: `
      <p>${SELLER_INFO.brandName}, oyun deneyimini sürdürmek ve (onay vermeniz halinde) site performansını ölçmek amacıyla tarayıcı çerezleri ve <code>localStorage</code> kullanır.</p>
      <ul>
        <li><strong>Zorunlu Depolama:</strong> Özel kart düzenlemeleriniz, seçtiğiniz oyun ayarları ve çerez onay tercihiniz yalnızca cihazınızda saklanır.</li>
        <li><strong>Analitik ve Reklam Çerezleri:</strong> Google AdSense veya analitik araçları yalnızca çerez tercihinde onay vermeniz halinde etkinleştirilir.</li>
      </ul>
    `,
  },
};
