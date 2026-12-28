import { shuffleArray } from './engine.js';
import { getCharacterImageSrc } from './avatar.js';

export const TRIVIA_DIFFICULTIES = [
  { id: 'mixed', name: '🎯 Karışık (Artan Zorluk)', mult: 1 },
  { id: 'easy', name: '🟢 Kolay', mult: 1 },
  { id: 'medium', name: '🟡 Orta', mult: 1.5 },
  { id: 'hard', name: '🔴 Uzman', mult: 2 },
];

export const TRIVIA_CATEGORIES = [
  { id: 'all', name: 'Karışık (Tümü)', icon: '🎲' },
  { id: 'hp', name: 'Harry Potter', icon: '⚡' },
  { id: 'lotr', name: 'Yüzüklerin Efendisi', icon: '💍' },
  { id: 'marvel', name: 'Marvel Evreni', icon: '🦸' },
  { id: 'dc', name: 'DC Evreni', icon: '🦇' },
  { id: 'got', name: 'Game of Thrones', icon: '🐉' },
  { id: 'cinema', name: 'Sinema, Dizi & Aktörler', icon: '🎬' },
  { id: 'visual', name: 'Görselli & Sahtekar Bul', icon: '🖼️' },
  { id: 'music', name: 'Müzik & Şarkılar', icon: '🎵' },
  { id: 'sports', name: 'Spor & Futbol', icon: '⚽' },
  { id: 'food', name: 'Yemek & Kültür', icon: '🍽️' },
  { id: 'history', name: 'Tarih & Coğrafya', icon: '🌍' },
  { id: 'science', name: 'Bilim & Teknoloji', icon: '🔬' },
  { id: 'myth', name: 'Mitoloji & Edebiyat', icon: '🏛️' },
];

export const STATIC_TRIVIA_QUESTIONS = [
  // ===== HARRY POTTER (easy / medium / hard + Doğru/Yanlış) =====
  {
    id: 'hp-e-1',
    category: 'hp',
    categoryLabel: 'Harry Potter',
    difficulty: 'easy',
    question: 'Hogwarts’ın dört binasından hangisinin simgesi porsuktur?',
    options: ['Hufflepuff', 'Ravenclaw', 'Slytherin', 'Gryffindor'],
    correctIndex: 0,
    funFact: 'Hufflepuff binasının kurucusu Helga Hufflepuff’tır.',
  },
  {
    id: 'hp-e-2',
    category: 'hp',
    categoryLabel: 'Harry Potter',
    difficulty: 'easy',
    question: 'Harry Potter’ın baykuşunun adı nedir?',
    options: ['Hedwig', 'Errol', 'Pigwidgeon', 'Crookshanks'],
    correctIndex: 0,
    funFact: 'Hedwig, Hagrid’in Harry’ye 11. doğum gününde aldığı kar baykuşudur.',
  },
  {
    id: 'hp-m-1',
    category: 'hp',
    categoryLabel: 'Harry Potter',
    difficulty: 'medium',
    question: 'Çapulcu Haritası’nda (Marauder’s Map) "Patiayak" (Padfoot) lakabı kime aittir?',
    options: ['Sirius Black', 'Remus Lupin', 'James Potter', 'Peter Pettigrew'],
    correctIndex: 0,
    funFact: 'Sirius Black bir Animagus olarak büyük siyah bir köpeğe dönüşebildiği için bu lakabı almıştır.',
  },
  {
    id: 'hp-m-2',
    category: 'hp',
    categoryLabel: 'Harry Potter',
    difficulty: 'medium',
    question: 'Severus Snape karakterini tüm Harry Potter filmlerinde canlandıran usta aktör kimdir?',
    options: ['Alan Rickman', 'Gary Oldman', 'Ralph Fiennes', 'Jason Isaacs'],
    correctIndex: 0,
    funFact: 'J.K. Rowling, Snape’in gerçek sırrını çekimler bitmeden yıllar önce yalnızca Alan Rickman’a söylemişti.',
  },
  {
    id: 'hp-h-1',
    category: 'hp',
    categoryLabel: 'Harry Potter',
    difficulty: 'hard',
    question: 'Voldemort’un kolyesini mağaradan çalan "R.A.B." baş harfleri hangi karaktere aittir?',
    options: ['Regulus Arcturus Black', 'Rufus Scrimgeour', 'Remus Alastor Black', 'Rodolphus Lestrange'],
    correctIndex: 0,
    funFact: 'Sirius Black’in küçük kardeşi Regulus, ev cini Kreacher’ın yardımıyla Hortkuluk’u değiştirmişti.',
  },
  {
    id: 'hp-h-2',
    category: 'hp',
    categoryLabel: 'Harry Potter',
    difficulty: 'hard',
    question: 'Harry Potter’ın asasının özünde ne vardır ve bu öz hangi yaratıktan alınmıştır?',
    options: ['Anka tüyü — Fawkes', 'Ejderha yürek teli — Macar Boynuzkuyruk', 'Tekboynuz kılı — Yasak Orman', 'Thestral kuyruk kılı — Mürver Asa'],
    correctIndex: 0,
    funFact: 'Dumbledore’un anka kuşu Fawkes, yalnızca iki tüy vermiştir: biri Harry’nin, diğeri Voldemort’un asasında.',
  },
  {
    id: 'hp-tf-1',
    category: 'hp',
    categoryLabel: 'Harry Potter • Hızlı Tur',
    difficulty: 'medium',
    type: 'tf',
    question: 'Doğru mu Yanlış mı: Quidditch oyununda Altın Snitch’i yakalayan takım otomatik olarak 150 puan kazanır ve maç biter.',
    options: ['Doğru', 'Yanlış'],
    correctIndex: 0,
    funFact: 'Ancak 1994 Dünya Kupası’nda Krum Snitch’i yakalamasına rağmen İrlanda puan farkıyla kazanmıştı.',
  },

  // ===== YÜZÜKLERİN EFENDİSİ (LOTR) =====
  {
    id: 'lotr-e-1',
    category: 'lotr',
    categoryLabel: 'Yüzüklerin Efendisi',
    difficulty: 'easy',
    question: 'Tek Yüzük yalnızca hangi yanardağın ateşinde yok edilebilir?',
    options: ['Hüküm Dağı (Mount Doom)', 'Yalnız Dağ (Erebor)', 'Caradhras', 'Amon Hen'],
    correctIndex: 0,
    funFact: 'Sauron, Tek Yüzük’ü Mordor’daki Hüküm Dağı’nın (Orodruin) çatlaklarında dövmüştür.',
  },
  {
    id: 'lotr-e-2',
    category: 'lotr',
    categoryLabel: 'Yüzüklerin Efendisi',
    difficulty: 'easy',
    question: 'Yüzük Kardeşliği’nde tek cüce üye kimdir?',
    options: ['Gimli', 'Thorin Meşekalkan', 'Balin', 'Dwalin'],
    correctIndex: 0,
    funFact: 'Glóin oğlu Gimli, başlangıçtaki düşmanlığa rağmen Legolas ile efsanevi bir dostluk kurmuştur.',
  },
  {
    id: 'lotr-m-1',
    category: 'lotr',
    categoryLabel: 'Yüzüklerin Efendisi',
    difficulty: 'medium',
    question: 'Aragorn’un kırık kılıcı Narsil yeniden dövüldüğünde hangi adı almıştır?',
    options: ['Andúril (Batının Alevi)', 'Glamdring', 'Sting (İğne)', 'Orcrist'],
    correctIndex: 0,
    funFact: 'Elrond’un emriyle Ayrıkvadi’de yeniden dövülen Andúril, Pelennor Çayırları’nda kullanılmıştır.',
  },
  {
    id: 'lotr-m-2',
    category: 'lotr',
    categoryLabel: 'Yüzüklerin Efendisi',
    difficulty: 'medium',
    question: 'İki Kule filminde Miğfer Dibi (Helm’s Deep) kapısı önündeki sahnede Viggo Mortensen’in gerçekten ayak parmağının kırıldığı sahne hangisidir?',
    options: ['Uruk-hai miğferini tekmeleyip çığlık attığı sahne', 'At üstünde warglarla savaştığı sahne', 'Legolas ile duvar merdivenine tırmandığı sahne', 'Éowyn’e kılıç öğrettiği sahne'],
    correctIndex: 0,
    funFact: 'Viggo Mortensen’in acı çığlığı tamamen gerçektir ve Peter Jackson o çekimi filme koymuştur.',
  },
  {
    id: 'lotr-h-1',
    category: 'lotr',
    categoryLabel: 'Yüzüklerin Efendisi',
    difficulty: 'hard',
    question: 'Saruman rolünü oynayan Christopher Lee’nin J.R.R. Tolkien ile ilgili diğer aktörlerde olmayan eşsiz özelliği nedir?',
    options: ['Tolkien ile bizzat tanışmış tek oyuncudur', 'Kitapların sesli versiyonunu ilk o okumuştur', 'Elrond rolü için seçmelere girip kaybetmiştir', 'Senaryodaki Elfçe diyalogları yazmıştır'],
    correctIndex: 0,
    funFact: 'Christopher Lee, Tolkien’i bir barda görüp bizzat tanışmış ve her yıl Yüzüklerin Efendisi’ni baştan okurmuş.',
  },
  {
    id: 'lotr-h-2',
    category: 'lotr',
    categoryLabel: 'Yüzüklerin Efendisi',
    difficulty: 'hard',
    question: 'Gondor’un Vekilharcı Denethor’un iki oğlunun isimleri sırasıyla (büyük ve küçük) nedir?',
    options: ['Boromir ve Faramir', 'Faramir ve Boromir', 'Théodred ve Éomer', 'Isildur ve Anárion'],
    correctIndex: 0,
    funFact: 'Boromir büyük oğul ve Gondor’un gözbebeğiyken, Faramir Ithilien korucularının komutanıdır.',
  },
  {
    id: 'lotr-tf-1',
    category: 'lotr',
    categoryLabel: 'LOTR • Hızlı Tur',
    difficulty: 'medium',
    type: 'tf',
    question: 'Doğru mu Yanlış mı: Yüzüklerin Efendisi: Kralın Dönüşü aday olduğu 11 Oscar’ın tamamını kazanarak rekor kırmıştır.',
    options: ['Doğru', 'Yanlış'],
    correctIndex: 0,
    funFact: 'Ben-Hur ve Titanic ile birlikte 11 Oscar kazanan 3 filmden biridir, ancak aday olduğu tüm ödülleri alan tek 11’liktir.',
  },

  // ===== MARVEL EVRENİ =====
  {
    id: 'mar-e-1',
    category: 'marvel',
    categoryLabel: 'Marvel Evreni',
    difficulty: 'easy',
    question: 'Iron Man’in yapay zekâ asistanı J.A.R.V.I.S. daha sonra hangi karaktere dönüşmüştür?',
    options: ['Vision', 'Ultron', 'F.R.I.D.A.Y.', 'War Machine'],
    correctIndex: 0,
    funFact: 'Zihin Taşı ve J.A.R.V.I.S.’in birleşimiyle Vision doğmuştur.',
  },
  {
    id: 'mar-m-1',
    category: 'marvel',
    categoryLabel: 'Marvel Evreni',
    difficulty: 'medium',
    question: 'Avengers: Endgame filminde Vormir’de Ruh Taşı’nı alabilmek için kendini feda eden kahraman kimdir?',
    options: ['Black Widow (Natasha Romanoff)', 'Hawkeye (Clint Barton)', 'Gamora', 'Nebula'],
    correctIndex: 0,
    funFact: 'Gamora, Infinity War’da Thanos tarafından feda edilmişti; Endgame’de ise Natasha kendini feda etti.',
  },
  {
    id: 'mar-m-2',
    category: 'marvel',
    categoryLabel: 'Marvel Evreni',
    difficulty: 'medium',
    question: 'X-Men serisinde Profesör Charles Xavier ve genç Magneto’nun yaşlı hallerini sırasıyla hangi iki efsane aktör oynamıştır?',
    options: ['Patrick Stewart & Ian McKellen', 'James McAvoy & Michael Fassbender', 'Hugh Jackman & Ryan Reynolds', 'Anthony Hopkins & Tom Hiddleston'],
    correctIndex: 0,
    funFact: 'Patrick Stewart ve Ian McKellen gerçek hayatta da en yakın arkadaşlardır.',
  },
  {
    id: 'mar-h-1',
    category: 'marvel',
    categoryLabel: 'Marvel Evreni',
    difficulty: 'hard',
    question: 'Thor’un yeni silahı Stormbreaker’ı Nidavellir’de döven cüce kralı Eitri karakterini hangi ünlü oyuncu canlandırmıştır?',
    options: ['Peter Dinklage', 'Jeff Goldblum', 'Taika Waititi', 'Benicio del Toro'],
    correctIndex: 0,
    funFact: 'Game of Thrones’ta Tyrion Lannister’ı oynayan Peter Dinklage, MCU’da dev cüce Eitri’ye hayat vermiştir.',
  },
  {
    id: 'mar-h-2',
    category: 'marvel',
    categoryLabel: 'Marvel Evreni',
    difficulty: 'hard',
    question: 'Kaptan Amerika: Kahramanların Savaşı (Civil War) filminde imzalanmak istenen uluslararası anlaşmanın adı nedir?',
    options: ['Sokovia Anlaşması', 'Wakanda Paktı', 'Asgard Protokolü', 'New York Mutabakatı'],
    correctIndex: 0,
    funFact: 'Age of Ultron’daki Sokovia yıkımının ardından BM tarafından gündeme getirilmiştir.',
  },

  // ===== DC EVRENİ =====
  {
    id: 'dc-e-1',
    category: 'dc',
    categoryLabel: 'DC Evreni',
    difficulty: 'easy',
    question: 'Batman’in koruduğu karanlık ve suç dolu şehrin adı nedir?',
    options: ['Gotham City', 'Metropolis', 'Central City', 'Star City'],
    correctIndex: 0,
    funFact: 'Metropolis ise Superman’in yaşadığı ve koruduğu şehirdir.',
  },
  {
    id: 'dc-m-1',
    category: 'dc',
    categoryLabel: 'DC Evreni',
    difficulty: 'medium',
    question: 'Joker rolüyle Oscar kazanan iki farklı aktör kimlerdir?',
    options: ['Heath Ledger & Joaquin Phoenix', 'Jack Nicholson & Jared Leto', 'Mark Hamill & Barry Keoghan', 'Cesar Romero & Heath Ledger'],
    correctIndex: 0,
    funFact: 'Heath Ledger (En İyi Yardımcı Erkek) ve Joaquin Phoenix (En İyi Erkek Oyuncu) aynı karakterle Oscar alan nadir isimlerdendir.',
  },
  {
    id: 'dc-h-1',
    category: 'dc',
    categoryLabel: 'DC Evreni',
    difficulty: 'hard',
    question: 'Christopher Nolan’ın Kara Şövalye üçlemesinde Bruce Wayne’i Gölgeler Birliği’nde eğiten karakter kimdir?',
    options: ['Ra’s al Ghul (Henri Ducard)', 'Bane', 'Scarecrow', 'Carmine Falcone'],
    correctIndex: 0,
    funFact: 'Liam Neeson’ın canlandırdığı karakter ilk başta kendini Henri Ducard olarak tanıtmıştır.',
  },

  // ===== GAME OF THRONES =====
  {
    id: 'got-e-1',
    category: 'got',
    categoryLabel: 'Game of Thrones',
    difficulty: 'easy',
    question: '"Winter is Coming" (Kış Geliyor) sözü hangi hanenin sloganıdır?',
    options: ['Stark Hanesi', 'Lannister Hanesi', 'Targaryen Hanesi', 'Baratheon Hanesi'],
    correctIndex: 0,
    funFact: 'Lannisterların resmi sloganı ise "Hear Me Roar!"dur ("Bir Lannister borcunu her zaman öder" gayriresmi sözdür).',
  },
  {
    id: 'got-m-1',
    category: 'got',
    categoryLabel: 'Game of Thrones',
    difficulty: 'medium',
    question: 'Daenerys Targaryen’in üç ejderhasından yeşil olanın (kardeşinin adından gelen) ismi nedir?',
    options: ['Rhaegal', 'Drogon', 'Viserion', 'Balerion'],
    correctIndex: 0,
    funFact: 'Drogon (Khal Drogo), Rhaegal (Rhaegar Targaryen) ve Viserion (Viserys Targaryen) isimlerini taşır.',
  },
  {
    id: 'got-h-1',
    category: 'got',
    categoryLabel: 'Game of Thrones',
    difficulty: 'hard',
    question: 'Jon Snow’un gerçek anne ve babası kimlerdir?',
    options: ['Lyanna Stark ve Rhaegar Targaryen', 'Catelyn Stark ve Ned Stark', 'Ashara Dayne ve Brandon Stark', 'Lyanna Stark ve Robert Baratheon'],
    correctIndex: 0,
    funFact: 'Ned Stark, kız kardeşi Lyanna’ya verdiği sözü tutmak için Jon’u kendi gayrimeşru oğlu gibi büyütmüştür.',
  },

  // ===== SİNEMA, DİZİ, YEŞİLÇAM & AKTÖRLER =====
  {
    id: 'cin-e-1',
    category: 'cinema',
    categoryLabel: 'Sinema, Dizi & Aktörler',
    difficulty: 'easy',
    question: '"Hababam Sınıfı" serisinde Mahmut Hoca karakterine hayat veren efsane oyuncu kimdir?',
    options: ['Münir Özkul', 'Kemal Sunal', 'Şener Şen', 'Halit Akçatepe'],
    correctIndex: 0,
    funFact: 'Münir Özkul, Mahmut Hoca rolüyle Türk sinemasının en ikonik öğretmen figürünü yaratmıştır.',
  },
  {
    id: 'cin-e-2',
    category: 'cinema',
    categoryLabel: 'Sinema, Dizi & Aktörler',
    difficulty: 'easy',
    question: 'Breaking Bad dizisinde Walter White’ın ürettiği ürünün karakteristik rengi nedir?',
    options: ['Mavi', 'Yeşil', 'Mor', 'Kehribar'],
    correctIndex: 0,
    funFact: 'Saflığı nedeniyle "Blue Sky" lakabını almıştır.',
  },
  {
    id: 'cin-m-1',
    category: 'cinema',
    categoryLabel: 'Sinema, Dizi & Aktörler',
    difficulty: 'medium',
    question: 'Robin Williams’ın "Can Dostum" (Good Will Hunting) filmindeki rolü ona hangi ödülü kazandırmıştır?',
    options: ['En İyi Yardımcı Erkek Oyuncu Oscarı', 'En İyi Yönetmen Oscarı', 'Altın Palmiye', 'Emmy Ödülü'],
    correctIndex: 0,
    funFact: 'Sean Maguire rolüyle 1998 yılında Oscar heykelciğini kazanmıştır.',
  },
  {
    id: 'cin-m-2',
    category: 'cinema',
    categoryLabel: 'Sinema, Dizi & Aktörler',
    difficulty: 'medium',
    question: '"Eşkıya" (1996) filminde Baran karakterini Şener Şen oynarken, Cumali karakterini kim canlandırmıştır?',
    options: ['Uğur Yücel', 'Haluk Bilginer', 'Çetin Tekindor', 'Okan Yalabık'],
    correctIndex: 0,
    funFact: 'Yavuz Turgul’un yönettiği Eşkıya, 90’lı yıllarda Türk sinemasına seyirciyi geri döndüren film olmuştur.',
  },
  {
    id: 'cin-h-1',
    category: 'cinema',
    categoryLabel: 'Sinema, Dizi & Aktörler',
    difficulty: 'hard',
    question: 'Leonardo DiCaprio, defalarca aday olduktan sonra ilk Oscar’ını hangi filmdeki performansıyla kazanmıştır?',
    options: ['Diriliş (The Revenant)', 'Para Avcısı (The Wolf of Wall Street)', 'Başlangıç (Inception)', 'Zindan Adası (Shutter Island)'],
    correctIndex: 0,
    funFact: '2016 yılında Alejandro González Iñárritu’nun yönettiği The Revenant ile En İyi Erkek Oyuncu Oscar’ını aldı.',
  },
  {
    id: 'cin-h-2',
    category: 'cinema',
    categoryLabel: 'Sinema, Dizi & Aktörler',
    difficulty: 'hard',
    question: 'Yeşilçam’da "Selvi Boylum Al Yazmalım" filminde Asya’nın "Sevgi neydi? Sevgi..." tiradını söylediği finalde İlyas’ı kim oynamıştır?',
    options: ['Kadir İnanır', 'Tarık Akan', 'Ahmet Mekin', 'Cüneyt Arkın'],
    correctIndex: 0,
    funFact: 'Filmde Asya’yı Türkan Şoray, Cemşit’i ise Ahmet Mekin canlandırmıştır.',
  },

  // ===== MÜZİK, SPOR, YEMEK, TARİH, BİLİM, MİTOLOJİ =====
  {
    id: 'tr-mus-1',
    category: 'music',
    categoryLabel: 'Müzik & Şarkılar',
    difficulty: 'easy',
    question: 'Türkiye’ye 2003 yılında Eurovision birinciliği getiren "Everyway That I Can" şarkısını kim seslendirmiştir?',
    options: ['Sertab Erener', 'Şebnem Paker', 'Hadise', 'Kenan Doğulu'],
    correctIndex: 0,
    funFact: 'Sertab Erener, Riga’da 167 puanla birinciliği kazanmıştı.',
  },
  {
    id: 'tr-mus-2',
    category: 'music',
    categoryLabel: 'Müzik & Şarkılar',
    difficulty: 'medium',
    question: 'Barış Manço’nun "Gülpembe" şarkısının bestesi kime aittir?',
    options: ['Ahmet Güvenç', 'Cem Karaca', 'Erkin Koray', 'Fikret Kızılok'],
    correctIndex: 0,
    funFact: 'Kurtalan Ekspres basçısı Ahmet Güvenç tarafından bestelenmiştir.',
  },
  {
    id: 'tr-spo-1',
    category: 'sports',
    categoryLabel: 'Spor & Futbol',
    difficulty: 'easy',
    question: 'UEFA Şampiyonlar Ligi kupasını en fazla kazanan kulüp hangisidir?',
    options: ['Real Madrid', 'AC Milan', 'Bayern Münih', 'Liverpool'],
    correctIndex: 0,
    funFact: 'Real Madrid kupayı 15 kez müzesine götürmüştür.',
  },
  {
    id: 'tr-spo-2',
    category: 'sports',
    categoryLabel: 'Spor & Futbol',
    difficulty: 'hard',
    question: 'Formula 1 tarihinde 7 kez dünya şampiyonu olan iki pilot kimlerdir?',
    options: ['Michael Schumacher & Lewis Hamilton', 'Ayrton Senna & Alain Prost', 'Max Verstappen & Sebastian Vettel', 'Niki Lauda & Juan Manuel Fangio'],
    correctIndex: 0,
    funFact: 'İki efsane pilot da 7’şer şampiyonlukla zirveyi paylaşmaktadır.',
  },
  {
    id: 'tr-foo-1',
    category: 'food',
    categoryLabel: 'Yemek & Kültür',
    difficulty: 'medium',
    question: 'Dünyanın en pahalı baharatı olarak bilinen ve çiçeğinin tepeciklerinden elde edilen baharat hangisidir?',
    options: ['Safran', 'Kakule', 'Vanilya', 'Sumak'],
    correctIndex: 0,
    funFact: '1 kilogram safran elde etmek için yaklaşık 150.000 çiçeğin elle toplanması gerekir.',
  },
  {
    id: 'tr-his-1',
    category: 'history',
    categoryLabel: 'Tarih & Coğrafya',
    difficulty: 'medium',
    question: 'İnsanlık tarihinin bilinen en eski anıtsal tapınak kompleksi olan Göbeklitepe hangi ilimizdedir?',
    options: ['Şanlıurfa', 'Mardin', 'Gaziantep', 'Diyarbakır'],
    correctIndex: 0,
    funFact: 'MÖ 9600–8200 yıllarına tarihlenen Göbeklitepe, Stonehenge’den yaklaşık 7.000 yıl daha eskidir.',
  },
  {
    id: 'tr-sci-1',
    category: 'science',
    categoryLabel: 'Bilim & Teknoloji',
    difficulty: 'easy',
    question: 'Periyodik tabloda "Au" sembolü hangi elementi temsil eder?',
    options: ['Altın', 'Gümüş', 'Alüminyum', 'Argon'],
    correctIndex: 0,
    funFact: 'Latince "Aurum" (parlayan şafak) kelimesinden gelir.',
  },
  {
    id: 'tr-myt-1',
    category: 'myth',
    categoryLabel: 'Mitoloji & Edebiyat',
    difficulty: 'medium',
    question: 'İskandinav mitolojisinde Thor’un yalnızca layık olanların kaldırabildiği çekicinin adı nedir?',
    options: ['Mjölnir', 'Gungnir', 'Stormbreaker', 'Gram'],
    correctIndex: 0,
    funFact: 'Gungnir ise Odin’in hiç ıskalamayan mızrağının adıdır.',
  },
];

const CATEGORY_TO_UNIVERSE_IDS = {
  hp: ['harry-potter'],
  lotr: ['lotr'],
  marvel: ['marvel'],
  dc: ['dc'],
  got: ['got'],
  cinema: ['hollywood', 'yesilcam', 'sanatcilar', 'yabanci-diziler', 'turk-dizileri', 'harry-potter', 'lotr', 'marvel', 'dc', 'got'],
};

/**
 * Mevcut 34 evrenlik görselli havuzdan 3 farklı türde soru üretir:
 *  1. Görseldeki Kimdir / Nedir? (Zorluk 'hard' ise aynı alt gruptan çeldiriciler seçer)
 *  2. 🎭 Sahtekarı Bul (Odd One Out): 4 kart içinden farklı evrenden/gruptan olanı bul!
 *  3. 🔗 Grup / Evren Eşleştirme
 */
export function buildVisualTriviaQuestions(universes, count = 12, { categoryId = 'all', difficulty = 'mixed' } = {}) {
  const mappedIds = CATEGORY_TO_UNIVERSE_IDS[categoryId];
  const targetUniverses = mappedIds
    ? universes.filter((u) => mappedIds.includes(u.id) && u.characters?.length >= 6)
    : universes.filter((u) => u.characters && u.characters.length >= 6);

  if (targetUniverses.length === 0) return [];

  const questions = [];
  const shuffledUnis = shuffleArray(targetUniverses);
  const diffCycle = ['easy', 'medium', 'hard'];

  for (let i = 0; i < count; i += 1) {
    const qDiff = difficulty === 'mixed' ? diffCycle[i % 3] : difficulty;
    const u = shuffledUnis[i % shuffledUnis.length];
    const chars = shuffleArray(u.characters);
    const target = chars[0];
    if (!target) continue;

    const image = getCharacterImageSrc(target);
    const format = i % 3;

    if (format === 1 && universes.length >= 4) {
      // Tip 2: 🎭 Sahtekarı Bul (Odd One Out)
      const sameGroup = chars.filter((c) => c.id !== target.id);
      const otherUni = shuffleArray(universes.filter((x) => x.id !== u.id && x.characters?.length >= 2))[0];
      if (sameGroup.length >= 3 && otherUni) {
        const impostor = shuffleArray(otherUni.characters)[0];
        const rawOpts = shuffleArray([
          { ...sameGroup[0], isImp: false },
          { ...sameGroup[1], isImp: false },
          { ...sameGroup[2], isImp: false },
          { ...impostor, isImp: true },
        ]);
        const correctIndex = rawOpts.findIndex((o) => o.isImp);
        questions.push({
          id: `vis-odd-${u.id}-${impostor.id}-${i}`,
          category: categoryId === 'all' ? 'visual' : categoryId,
          categoryLabel: `${u.name} • Sahtekarı Bul`,
          difficulty: qDiff,
          type: 'odd_one_out',
          question: `Aşağıdaki 4 karttan hangisi "${u.name}" evrenine AİT DEĞİLDİR (Sahtekar)?`,
          options: rawOpts.map((o) => o.name),
          optionImages: rawOpts.map((o) => getCharacterImageSrc(o)),
          correctIndex,
          funFact: `${impostor.name} aslında "${otherUni.name}" evrenindendir!`,
        });
        continue;
      }
    }

    if (format === 2 && target.faction) {
      // Tip 3: Alt Grup / Hane / Kategori Tahmini
      const distinctFactions = [...new Set(u.characters.map((c) => c.faction).filter(Boolean))];
      if (distinctFactions.length >= 4) {
        const otherFactions = shuffleArray(distinctFactions.filter((f) => f !== target.faction)).slice(0, 3);
        const rawOpts = shuffleArray([target.faction, ...otherFactions]);
        const correctIndex = rawOpts.indexOf(target.faction);
        questions.push({
          id: `vis-fac-${u.id}-${target.id}-${i}`,
          category: categoryId === 'all' ? 'visual' : categoryId,
          categoryLabel: `${u.name} • Grup/Hane`,
          difficulty: qDiff,
          type: 'visual',
          image,
          question: `${u.name} evrenindeki "${target.name}" hangi grup / kategori / haneye aittir?`,
          options: rawOpts,
          correctIndex,
          funFact: `${target.name} • ${target.faction}${target.title ? ` (${target.title})` : ''}`,
        });
        continue;
      }
    }

    // Tip 1: Görseldeki kimdir / nedir? (Hard modunda aynı faction'dan çeldiriciler)
    const sameFactionChars = chars.filter((c) => c.id !== target.id && c.faction === target.faction);
    const distractors =
      qDiff === 'hard' && sameFactionChars.length >= 3
        ? sameFactionChars.slice(0, 3)
        : chars.slice(1, 4);
    if (distractors.length < 3) continue;

    const rawOpts = shuffleArray([target, ...distractors]);
    const correctIndex = rawOpts.findIndex((c) => c.id === target.id);
    questions.push({
      id: `vis-who-${u.id}-${target.id}-${i}`,
      category: categoryId === 'all' ? 'visual' : categoryId,
      categoryLabel: `${u.name} • Görsel`,
      difficulty: qDiff,
      type: 'visual',
      image,
      question: `${u.name} evreninden bu görsel kime / neye aittir?`,
      options: rawOpts.map((c) => c.name),
      correctIndex,
      funFact: `${target.name} • ${target.faction || u.name}${target.title ? ` (${target.title})` : ''}`,
    });
  }

  return questions;
}

export function buildTriviaDeck({ categoryId = 'all', difficulty = 'mixed', universes = [], count = 10 }) {
  const filterByDiff = (list) =>
    difficulty === 'mixed' ? list : list.filter((q) => (q.difficulty || 'medium') === difficulty);

  let staticPool =
    categoryId === 'all'
      ? STATIC_TRIVIA_QUESTIONS
      : STATIC_TRIVIA_QUESTIONS.filter((q) => q.category === categoryId);

  const filteredStatic = filterByDiff(staticPool);
  staticPool = filteredStatic.length > 0 ? filteredStatic : staticPool;

  let pool = [];
  if (categoryId === 'visual') {
    pool = buildVisualTriviaQuestions(universes, Math.max(count, 16), { categoryId: 'all', difficulty });
  } else if (categoryId === 'all') {
    const visualPool = buildVisualTriviaQuestions(universes, Math.ceil(count * 0.5), { categoryId: 'all', difficulty });
    pool = shuffleArray([...staticPool, ...visualPool]);
  } else if (CATEGORY_TO_UNIVERSE_IDS[categoryId]) {
    // HP, LOTR, Marvel, DC, GoT, Sinema: Hem derin lore soruları hem görselli + sahtekar bul soruları!
    const visualPool = buildVisualTriviaQuestions(universes, Math.ceil(count * 0.6), { categoryId, difficulty });
    pool = shuffleArray([...staticPool, ...visualPool]);
  } else {
    pool = shuffleArray(staticPool);
  }

  // Yeterli soru yoksa görsellerden veya genel havuzdan tamamla
  if (pool.length < count) {
    const extras = shuffleArray([
      ...buildVisualTriviaQuestions(universes, count, { categoryId, difficulty }),
      ...STATIC_TRIVIA_QUESTIONS,
    ]).filter((q) => !pool.some((p) => p.id === q.id));
    pool = [...pool, ...extras];
  }

  if (difficulty === 'mixed') {
    const order = { easy: 0, medium: 1, hard: 2 };
    const sliced = pool.slice(0, count);
    return sliced.sort((a, b) => (order[a.difficulty || 'medium'] ?? 1) - (order[b.difficulty || 'medium'] ?? 1));
  }

  return pool.slice(0, count);
}
