import { shuffleArray } from './engine.js';
import { getCharacterImageSrc } from './avatar.js';

export const TRIVIA_CATEGORIES = [
  { id: 'all', name: 'Karışık (Tümü)', icon: '🎲' },
  { id: 'visual', name: 'Evrenlerden Görselli', icon: '🖼️' },
  { id: 'cinema', name: 'Sinema & Diziler', icon: '🎬' },
  { id: 'music', name: 'Müzik & Şarkılar', icon: '🎵' },
  { id: 'sports', name: 'Spor & Futbol', icon: '⚽' },
  { id: 'food', name: 'Yemek & Kültür', icon: '🍽️' },
  { id: 'history', name: 'Tarih & Coğrafya', icon: '🌍' },
  { id: 'science', name: 'Bilim & Teknoloji', icon: '🔬' },
  { id: 'myth', name: 'Mitoloji & Edebiyat', icon: '🏛️' },
];

export const STATIC_TRIVIA_QUESTIONS = [
  // Sinema & Diziler
  {
    id: 'tr-cin-1',
    category: 'cinema',
    categoryLabel: 'Sinema & Diziler',
    question: '"Hababam Sınıfı" serisinde Mahmut Hoca karakterine hayat veren efsane oyuncu kimdir?',
    options: ['Münir Özkul', 'Kemal Sunal', 'Şener Şen', 'Halit Akçatepe'],
    correctIndex: 0,
    funFact: 'Münir Özkul, Mahmut Hoca rolüyle Türk sinemasının en ikonik öğretmen figürünü yaratmıştır.',
  },
  {
    id: 'tr-cin-2',
    category: 'cinema',
    categoryLabel: 'Sinema & Diziler',
    question: 'Christopher Nolan yönetmenliğindeki "Inception" filminde rüya katmanlarını ölçmek için kullanılan nesneye ne ad verilir?',
    options: ['Totem', 'Pusula', 'Anahtar', 'Tılsım'],
    correctIndex: 0,
    funFact: 'Cobb’un totemi, hiç durmadan dönen küçük kurşun bir topaçtır.',
  },
  {
    id: 'tr-cin-3',
    category: 'cinema',
    categoryLabel: 'Sinema & Diziler',
    question: 'Breaking Bad dizisinde Walter White’ın ürettiği ürünün karakteristik rengi nedir?',
    options: ['Mavi', 'Yeşil', 'Mor', 'Kehribar'],
    correctIndex: 0,
    funFact: 'Saflığı nedeniyle "Blue Sky" lakabını almıştır.',
  },
  {
    id: 'tr-cin-4',
    category: 'cinema',
    categoryLabel: 'Sinema & Diziler',
    question: '"Tosun Paşa" filminde Tellioğulları ile Seferoğulları hangi vadi için mücadele eder?',
    options: ['Yeşil Vadi', 'Kızıl Vadi', 'Gümüş Vadi', 'Altın Ova'],
    correctIndex: 0,
    funFact: 'Filmdeki sahte Tosun Paşa’yı Şaban (Kemal Sunal) canlandırır.',
  },
  {
    id: 'tr-cin-5',
    category: 'cinema',
    categoryLabel: 'Sinema & Diziler',
    question: 'Oscar tarihinde "En İyi Film" ödülünü kazanan ilk İngilizce dışı (yabancı dilde) yapım hangisidir?',
    options: ['Parazit (Parasite)', 'Roma', 'Amélie', 'Hayat Güzeldir'],
    correctIndex: 0,
    funFact: 'Güney Kore yapımı Parazit, 2020 Oscarlarında 4 dalda ödül kazanarak tarih yazdı.',
  },
  {
    id: 'tr-cin-6',
    category: 'cinema',
    categoryLabel: 'Sinema & Diziler',
    question: 'Harry Potter evreninde Hogwarts’ın dört binasından hangisinin simgesi porsuktur?',
    options: ['Hufflepuff', 'Ravenclaw', 'Slytherin', 'Gryffindor'],
    correctIndex: 0,
    funFact: 'Ravenclaw’ın simgesi ise kartaldır (filmlerde kuzgun olarak görünse de kitapta kartaldır).',
  },

  // Müzik & Şarkılar
  {
    id: 'tr-mus-1',
    category: 'music',
    categoryLabel: 'Müzik & Şarkılar',
    question: 'Türkiye’ye 2003 yılında Eurovision birinciliği getiren "Everyway That I Can" şarkısını kim seslendirmiştir?',
    options: ['Sertab Erener', 'Şebnem Paker', 'Hadise', 'Kenan Doğulu'],
    correctIndex: 0,
    funFact: 'Sertab Erener, Letonya’nın Riga şehrinde 167 puanla birinciliği kazanmıştı.',
  },
  {
    id: 'tr-mus-2',
    category: 'music',
    categoryLabel: 'Müzik & Şarkılar',
    question: 'Queen grubunun "Bohemian Rhapsody" şarkısında aşağıdaki müzik türlerinden hangisi yer ALMAZ?',
    options: ['Reggae', 'Opera', 'Hard Rock', 'Ballad'],
    correctIndex: 0,
    funFact: 'Şarkı 6 dakikaya yakın süresine rağmen nakaratsız yapısıyla müzik tarihini değiştirdi.',
  },
  {
    id: 'tr-mus-3',
    category: 'music',
    categoryLabel: 'Müzik & Şarkılar',
    question: 'Barış Manço’nun "Gülpembe" şarkısının bestesi kime aittir?',
    options: ['Ahmet Güvenç', 'Cem Karaca', 'Erkin Koray', 'Fikret Kızılok'],
    correctIndex: 0,
    funFact: 'Kurtalan Ekspres basçısı Ahmet Güvenç tarafından bestelenmiştir.',
  },
  {
    id: 'tr-mus-4',
    category: 'music',
    categoryLabel: 'Müzik & Şarkılar',
    question: 'Michael Jackson’ın "Thriller" albümü müzik tarihinde hangi unvana sahiptir?',
    options: ['Tüm zamanların en çok satan albümü', 'İlk dijital albüm', 'En kısa süreli albüm', 'En çok Grammy adaylıklı klasik albüm'],
    correctIndex: 0,
    funFact: '1982 çıkışlı albüm dünya çapında 70 milyondan fazla satmıştır.',
  },
  {
    id: 'tr-mus-5',
    category: 'music',
    categoryLabel: 'Müzik & Şarkılar',
    question: '"Firuze", "Sen Ağlama" ve "Tükeneceğiz" gibi klasiklerin söz yazarı olan "Minik Serçe" lakaplı sanatçı kimdir?',
    options: ['Sezen Aksu', 'Ajda Pekkan', 'Nilüfer', 'Nazan Öncel'],
    correctIndex: 0,
    funFact: 'Sezen Aksu, 1970’lerden bugüne yüzlerce hit şarkıya imza atmıştır.',
  },

  // Spor & Futbol
  {
    id: 'tr-spo-1',
    category: 'sports',
    categoryLabel: 'Spor & Futbol',
    question: '2002 FIFA Dünya Kupası’nda Türkiye Milli Takımı üçüncülük maçında hangi ülkeyi yenmiştir?',
    options: ['Güney Kore', 'Japonya', 'Senegal', 'Almanya'],
    correctIndex: 0,
    funFact: 'Hakan Şükür 11. saniyede Dünya Kupası tarihinin en hızlı golünü atmıştı.',
  },
  {
    id: 'tr-spo-2',
    category: 'sports',
    categoryLabel: 'Spor & Futbol',
    question: 'NBA tarihinde tüm zamanların en çok sayı atan oyuncusu (Normal Sezon) kimdir?',
    options: ['LeBron James', 'Kareem Abdul-Jabbar', 'Michael Jordan', 'Kobe Bryant'],
    correctIndex: 0,
    funFact: 'LeBron James 2023’te Kareem Abdul-Jabbar’ın 38.387 sayılık rekorunu geçti.',
  },
  {
    id: 'tr-spo-3',
    category: 'sports',
    categoryLabel: 'Spor & Futbol',
    question: 'UEFA Şampiyonlar Ligi kupasını en fazla kazanan kulüp hangisidir?',
    options: ['Real Madrid', 'AC Milan', 'Bayern Münih', 'Liverpool'],
    correctIndex: 0,
    funFact: 'Real Madrid kupayı 15 kez müzesine götürmüştür.',
  },
  {
    id: 'tr-spo-4',
    category: 'sports',
    categoryLabel: 'Spor & Futbol',
    question: 'Süper Lig tarihinde "Dört Büyükler" dışında şampiyonluk yaşayan iki kulüpten biri Trabzonspor’dur. Diğeri hangisidir?',
    options: ['Bursaspor ve Başakşehir (ikisi de)', 'Göztepe', 'Sivasspor', 'Eskişehirspor'],
    correctIndex: 0,
    funFact: 'Bursaspor 2009-10 sezonunda, Başakşehir ise 2019-20 sezonunda şampiyon olmuştur.',
  },
  {
    id: 'tr-spo-5',
    category: 'sports',
    categoryLabel: 'Spor & Futbol',
    question: 'Formula 1 tarihinde 7 kez dünya şampiyonu olan iki pilot kimlerdir?',
    options: ['Michael Schumacher & Lewis Hamilton', 'Ayrton Senna & Alain Prost', 'Max Verstappen & Sebastian Vettel', 'Niki Lauda & Juan Manuel Fangio'],
    correctIndex: 0,
    funFact: 'İki efsane pilot da 7’şer şampiyonlukla zirveyi paylaşmaktadır.',
  },

  // Yemek & Kültür
  {
    id: 'tr-foo-1',
    category: 'food',
    categoryLabel: 'Yemek & Kültür',
    question: 'Gaziantep’in coğrafi işaretli meşhur baklavasında geleneksel olarak hangi yağ ve kuruyemiş kullanılır?',
    options: ['Sadeyağ ve Antep fıstığı', 'Ayçiçek yağı ve ceviz', 'Tereyağı ve fındık', 'Zeytinyağı ve badem'],
    correctIndex: 0,
    funFact: 'Gaziantep Baklavası, AB tarafından tescillenen ilk Türk ürünüdür.',
  },
  {
    id: 'tr-foo-2',
    category: 'food',
    categoryLabel: 'Yemek & Kültür',
    question: 'İtalyan mutfağının klasiği "Tiramisu" kelimesinin İtalyanca kelime anlamı nedir?',
    options: ['Beni yukarı çek / Neşelendir', 'Kahveli rüya', 'Tatlı gece', 'Katmanlı krema'],
    correctIndex: 0,
    funFact: '"Tirami sù" ifadesi espresso ve kakao içerdiği için enerji verici anlamına gelir.',
  },
  {
    id: 'tr-foo-3',
    category: 'food',
    categoryLabel: 'Yemek & Kültür',
    question: 'Hangi Türk yemeği "Ali Nazik" adıyla bilinir ve ana malzemesi nedir?',
    options: ['Köz patlıcanlı yoğurt üzerinde kıyma/kuşbaşı', 'İnce bulgur ve cevizli köfte', 'Kuzu incik ve ayva', 'Fırınlanmış lahana sarması'],
    correctIndex: 0,
    funFact: 'Gaziantep mutfağının en sevilen kebap çeşitlerinden biridir.',
  },
  {
    id: 'tr-foo-4',
    category: 'food',
    categoryLabel: 'Yemek & Kültür',
    question: 'Dünyanın en pahalı baharatı olarak bilinen ve çiçeğinin tepeciklerinden elde edilen baharat hangisidir?',
    options: ['Safran', 'Kakule', 'Vanilya', 'Sumak'],
    correctIndex: 0,
    funFact: '1 kilogram safran elde etmek için yaklaşık 150.000 çiçeğin elle toplanması gerekir.',
  },

  // Tarih & Coğrafya
  {
    id: 'tr-his-1',
    category: 'history',
    categoryLabel: 'Tarih & Coğrafya',
    question: 'Hem Asya hem Avrupa kıtasında toprağı bulunan dünyadaki tek metropol şehir hangisidir?',
    options: ['İstanbul', 'Kahire', 'Moskova', 'Bakü'],
    correctIndex: 0,
    funFact: 'İstanbul Boğazı iki kıtayı birbirinden ayırır.',
  },
  {
    id: 'tr-his-2',
    category: 'history',
    categoryLabel: 'Tarih & Coğrafya',
    question: 'Dünyada yüzölçümü en küçük bağımsız ülke hangisidir?',
    options: ['Vatikan', 'Monako', 'San Marino', 'Liechtenstein'],
    correctIndex: 0,
    funFact: 'Vatikan yaklaşık 0.44 km² yüzölçümüne sahiptir.',
  },
  {
    id: 'tr-his-3',
    category: 'history',
    categoryLabel: 'Tarih & Coğrafya',
    question: 'İnsanlık tarihinin bilinen en eski anıtsal tapınak kompleksi olan Göbeklitepe hangi ilimizdedir?',
    options: ['Şanlıurfa', 'Mardin', 'Gaziantep', 'Diyarbakır'],
    correctIndex: 0,
    funFact: 'MÖ 9600–8200 yıllarına tarihlenen Göbeklitepe, Stonehenge’den yaklaşık 7.000 yıl daha eskidir.',
  },
  {
    id: 'tr-his-4',
    category: 'history',
    categoryLabel: 'Tarih & Coğrafya',
    question: 'Hangi gezegen Güneş Sistemi’nde kendi ekseni etrafında saat yönünde (diğerlerinin aksine) döner?',
    options: ['Venüs', 'Mars', 'Jüpiter', 'Merkür'],
    correctIndex: 0,
    funFact: 'Venüs’te Güneş batıdan doğar, doğudan batar.',
  },

  // Bilim & Teknoloji
  {
    id: 'tr-sci-1',
    category: 'science',
    categoryLabel: 'Bilim & Teknoloji',
    question: 'Periyodik tabloda "Au" sembolü hangi elementi temsil eder?',
    options: ['Altın', 'Gümüş', 'Alüminyum', 'Argon'],
    correctIndex: 0,
    funFact: 'Latince "Aurum" (parlayan şafak) kelimesinden gelir.',
  },
  {
    id: 'tr-sci-2',
    category: 'science',
    categoryLabel: 'Bilim & Teknoloji',
    question: 'İnternetin temel iletişim protokolü olan "HTTP" kısaltmasının açılımı nedir?',
    options: ['HyperText Transfer Protocol', 'High Tech Text Process', 'Host Transfer Terminal Port', 'Hyperlink Transmission Path'],
    correctIndex: 0,
    funFact: 'Tim Berners-Lee tarafından 1989-1991 yıllarında geliştirilmiştir.',
  },
  {
    id: 'tr-sci-3',
    category: 'science',
    categoryLabel: 'Bilim & Teknoloji',
    question: 'İnsan vücudundaki en sert madde hangisidir?',
    options: ['Diş minesi', 'Uyluk kemiği', 'Kafatası', 'Tırnak'],
    correctIndex: 0,
    funFact: 'Diş minesi %96 oranında mineral içerir ve kemikten bile daha serttir.',
  },
  {
    id: 'tr-sci-4',
    category: 'science',
    categoryLabel: 'Bilim & Teknoloji',
    question: 'Işık boşlukta saniyede yaklaşık kaç kilometre yol alır?',
    options: ['300.000 km', '150.000 km', '1.000.000 km', '30.000 km'],
    correctIndex: 0,
    funFact: 'Güneş ışığının Dünya’ya ulaşması yaklaşık 8 dakika 20 saniye sürer.',
  },

  // Mitoloji & Edebiyat
  {
    id: 'tr-myt-1',
    category: 'myth',
    categoryLabel: 'Mitoloji & Edebiyat',
    question: 'Yunan mitolojisinde topuğundan vurularak ölen ünlü Truva Savaşı kahramanı kimdir?',
    options: ['Aşil (Akhilleus)', 'Hektor', 'Odysseus', 'Herakles'],
    correctIndex: 0,
    funFact: 'Annesi Thetis onu ölümsüzlük nehrine batırırken topuğundan tuttuğu için tek zayıf noktası orası kalmıştır.',
  },
  {
    id: 'tr-myt-2',
    category: 'myth',
    categoryLabel: 'Mitoloji & Edebiyat',
    question: 'İskandinav mitolojisinde Thor’un yalnızca layık olanların kaldırabildiği çekicinin adı nedir?',
    options: ['Mjölnir', 'Gungnir', 'Stormbreaker', 'Gram'],
    correctIndex: 0,
    funFact: 'Gungnir ise Odin’in hiç ıskalamayan mızrağının adıdır.',
  },
  {
    id: 'tr-myt-3',
    category: 'myth',
    categoryLabel: 'Mitoloji & Edebiyat',
    question: '"Suç ve Ceza" romanının ana karakteri Raskolnikov hangi şehirde yaşar?',
    options: ['Sankt-Peterburg', 'Moskova', 'Viyana', 'Prag'],
    correctIndex: 0,
    funFact: 'Dostoyevski romanı 1866 yılında yayımlamıştır.',
  },
  {
    id: 'tr-myt-4',
    category: 'myth',
    categoryLabel: 'Mitoloji & Edebiyat',
    question: 'Mısır mitolojisinde ölülerin ruhlarını tartan, çakal başlı tanrı kimdir?',
    options: ['Anubis', 'Ra', 'Osiris', 'Horus'],
    correctIndex: 0,
    funFact: 'Kalbin ağırlığı hakikat tüyü (Maat) ile tartılırdı.',
  },
];

/**
 * Mevcut 34 evrenlik görselli havuzdan otomatik çoktan seçmeli sorular üretir.
 */
export function buildVisualTriviaQuestions(universes, count = 12) {
  const validUniverses = universes.filter((u) => u.characters && u.characters.length >= 6);
  if (validUniverses.length < 4) return [];

  const questions = [];
  const shuffledUnis = shuffleArray(validUniverses);

  for (let i = 0; i < count; i += 1) {
    const u = shuffledUnis[i % shuffledUnis.length];
    const chars = shuffleArray(u.characters);
    const target = chars[0];
    const distractors = chars.slice(1, 4);
    if (!target || distractors.length < 3) continue;

    const image = getCharacterImageSrc(target);
    const mode = i % 2;

    if (mode === 0) {
      // Tip 1: Görseldeki kimdir / nedir?
      const rawOpts = shuffleArray([target, ...distractors]);
      const correctIndex = rawOpts.findIndex((c) => c.id === target.id);
      questions.push({
        id: `vis-who-${u.id}-${target.id}-${i}`,
        category: 'visual',
        categoryLabel: `${u.name} (Görsel)`,
        image,
        question: `${u.name} evreninden bu görsel kime / neye aittir?`,
        options: rawOpts.map((c) => c.name),
        correctIndex,
        funFact: `${target.name} • ${target.faction || u.name}${target.title ? ` (${target.title})` : ''}`,
      });
    } else {
      // Tip 2: Bu kart hangi evrene aittir?
      const otherUnis = shuffleArray(validUniverses.filter((x) => x.id !== u.id)).slice(0, 3);
      const rawUnis = shuffleArray([u, ...otherUnis]);
      const correctIndex = rawUnis.findIndex((x) => x.id === u.id);
      questions.push({
        id: `vis-uni-${u.id}-${target.id}-${i}`,
        category: 'visual',
        categoryLabel: 'Evren Tahmini',
        image,
        question: `"${target.name}" kartı aşağıdaki hangi evrene aittir?`,
        options: rawUnis.map((x) => x.name),
        correctIndex,
        funFact: `${target.name}, ${u.name} kataloğunda yer alır.`,
      });
    }
  }

  return questions;
}

export function buildTriviaDeck({ categoryId = 'all', universes = [], count = 10 }) {
  let pool = [];
  if (categoryId === 'visual') {
    pool = buildVisualTriviaQuestions(universes, Math.max(count, 16));
  } else if (categoryId === 'all') {
    const visualPool = buildVisualTriviaQuestions(universes, Math.ceil(count * 0.5));
    pool = shuffleArray([...STATIC_TRIVIA_QUESTIONS, ...visualPool]);
  } else {
    pool = shuffleArray(STATIC_TRIVIA_QUESTIONS.filter((q) => q.category === categoryId));
  }

  // Yeterli soru yoksa diğer kategorilerden veya görsellerden tamamla
  if (pool.length < count) {
    const extras = shuffleArray([
      ...STATIC_TRIVIA_QUESTIONS,
      ...buildVisualTriviaQuestions(universes, count),
    ]).filter((q) => !pool.some((p) => p.id === q.id));
    pool = [...pool, ...extras];
  }

  return pool.slice(0, count);
}
