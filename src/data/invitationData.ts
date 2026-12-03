export interface GuestbookEntry {
  id: string;
  name: string;
  attendance: string;
  message: string;
  timestamp: string;
}

export type GreetingItem = GuestbookEntry;

export interface GalleryItem {
  id: string | number;
  url: string;
  src: string;
  title: string;
  caption?: string;
  alt?: string;
}

export type GalleryPhoto = GalleryItem;

export interface InvitationData {
  child: {
    fullName: string;
    nickname: string;
    gender: string;
    birthDate: string;
    birthDateFormatted: string;
    profilePhoto: string;
    heroPhoto: string;
    ceremonyName: string;
    parents: {
      father: string;
      mother: string;
    };
    familySignature: string;
  };
  ceremony: {
    title: string;
    subTitle: string;
    day: string;
    dateFormatted: string;
    dateFull: string;
    time: string;
    venueName: string;
    venueAddress: string;
    mapsUrl: string;
    targetIsoDate: string;
  };
  event: {
    title: string;
    day: string;
    dateFormatted: string;
    dateOnly: string;
    time: string;
    targetDateTime: string;
    address: string;
    mapsUrl: string;
  };
  parents: {
    father: string;
    mother: string;
    bigFamily: string;
  };
  religiousQuote: {
    sloka: string;
    source: string;
    translation: string;
  };
  quotes: {
    greeting: string;
    introText: string;
    sloka: string;
    slokaSource: string;
    slokaMeaning: string;
  };
  greetings: {
    omSwastiastu: string;
    intro: string;
    closingNote: string;
    omShanti: string;
    maturSuksma: string;
  };
  closing: {
    appreciationText: string;
    thankYouText: string;
    salamClosing: string;
    familySignature: string;
    maturSuksma: string;
    credits: string;
    creditsUrl: string;
    socialLinks: {
      instagram: string;
      facebook: string;
      youtube: string;
      whatsapp: string;
    };
  };
  gallery: GalleryItem[];
  media: {
    coverPhoto: string;
    introPhoto: string;
    gallery: GalleryPhoto[];
    audioUrl: string;
    audioTitle: string;
  };
  audio: {
    src: string;
    title: string;
  };
  initialWishes: GuestbookEntry[];
  initialGreetings: GuestbookEntry[];
}

const galleryData: GalleryItem[] = [
  {
    id: 'g1',
    src: '/images/gavin_gallery_1.jpg',
    url: '/images/gavin_gallery_1.jpg',
    alt: 'I Putu Gavin Rarendra Devanka berbusana adat Bali lengkap',
    title: 'Upacara Tigang Sasih Gavin',
    caption: 'Berbusana adat Bali dengan tedung agung, wayang & barong',
  },
  {
    id: 'g2',
    src: '/images/gavin_gallery_2.jpg',
    url: '/images/gavin_gallery_2.jpg',
    alt: 'I Putu Gavin Rarendra Devanka memegang seruling tradisional',
    title: 'Momen Bahagia Adik Gavin',
    caption: 'Nuansa tradisional Bali yang hangat dan penuh doa',
  },
  {
    id: 'g3',
    src: '/images/gavin_gallery_3.jpg',
    url: '/images/gavin_gallery_3.jpg',
    alt: 'Potret I Putu Gavin Rarendra Devanka berbusana payas Bali',
    title: 'Busana Payas Adik Gavin',
    caption: 'Tampak gagah dengan udeng dan saput songket Bali',
  },
  {
    id: 'g4',
    src: '/images/gavin_gallery_4.jpg',
    url: '/images/gavin_gallery_4.jpg',
    alt: 'Adik Gavin dalam tradisi mebayuh dengan guwungan dan ayam',
    title: 'Tradisi Adat Bali Gavin',
    caption: 'Dikelilingi ornamen guwungan bambu dan tedung keemasan',
  },
  {
    id: 'g5',
    src: '/images/gavin_gallery_5.jpg',
    url: '/images/gavin_gallery_5.jpg',
    alt: 'Ekspresi ceria I Putu Gavin Rarendra Devanka',
    title: 'Ekspresi Ceria Adik Gavin',
    caption: 'Senyum dan keceriaan dalam balutan kain tradisional',
  },
  {
    id: 'g6',
    src: '/images/gavin_gallery_6.jpg',
    url: '/images/gavin_gallery_6.jpg',
    alt: 'Potret teduh I Putu Gavin Rarendra Devanka',
    title: 'Potret Teduh Adik Gavin',
    caption: 'Menyambut doa restu pada upacara Tigang Sasih',
  },
];

const wishesData: GuestbookEntry[] = [
  {
    id: '1',
    name: 'Keluarga Besar',
    attendance: 'Saya akan hadir',
    message: 'Rahajeng nyanggra Upacara Tigang Sasih untuk adik Gavin tercinta. Dumogi dados putra sane suputra lan berbakti.',
    timestamp: '30 menit yang lalu',
  },
  {
    id: '2',
    name: 'Bli Wayan & Keluarga',
    attendance: 'Saya akan hadir',
    message: 'Rahajeng nyanggra Upacara Tigang Sasih nggih adik Gavin. Dumogi setata kenak, dados putra sane suputra, lan ngicenin karahayuan ring kulawarga.',
    timestamp: '2 jam yang lalu',
  },
  {
    id: '3',
    name: 'Kadek Ayu',
    attendance: 'Saya akan hadir',
    message: 'Selamat 3 bulanan untuk dek Gavin yang ganteng. Semoga tumbuh sehat, pintar, dan berbakti kepada orang tua.',
    timestamp: '3 jam yang lalu',
  },
];

export const invitationData: InvitationData = {
  child: {
    fullName: 'I Putu Gavin Rarendra Devanka',
    nickname: 'Gavin',
    gender: 'Laki-laki',
    birthDate: '31 Agustus 2026',
    birthDateFormatted: 'Senin, 31 Agustus 2026',
    profilePhoto: '/images/gavin_portrait.jpg',
    heroPhoto: '/images/gavin_gallery_1.jpg',
    ceremonyName: 'Upacara Manusa Yadnya Tigang Sasih (3 Bulanan)',
    parents: {
      father: 'I Wayan Agus Adi Ariama',
      mother: 'Ni Komang Ayu Indah Oktaviani',
    },
    familySignature: 'Keluarga Besar I Wayan Agus Adi Ariama',
  },

  ceremony: {
    title: 'Undangan Tigang Sasih',
    subTitle: 'Upacara Manusa Yadnya Tigang Sasih (3 Bulanan)',
    day: 'Senin',
    dateFormatted: '14 Desember 2026',
    dateFull: 'Senin, 14 Desember 2026',
    time: '09.00 WITA - Selesai',
    venueName: 'Rumah Kediaman',
    venueAddress: '⁠Link. Cenggiling',
    mapsUrl: 'https://maps.app.goo.gl/CyedZccaExTjTVBCA?g_st=iw',
    targetIsoDate: '2026-12-14T09:00:00+08:00',
  },

  event: {
    title: 'Undangan Tigang Sasih',
    day: 'Senin',
    dateFormatted: 'Senin, 14 Desember 2026',
    dateOnly: '14 Desember 2026',
    time: '09.00 WITA - Selesai',
    targetDateTime: '2026-12-14T09:00:00+08:00',
    address: '⁠Link. Cenggiling',
    mapsUrl: 'https://maps.app.goo.gl/CyedZccaExTjTVBCA?g_st=iw',
  },

  parents: {
    father: 'I Wayan Agus Adi Ariama',
    mother: 'Ni Komang Ayu Indah Oktaviani',
    bigFamily: 'Keluarga Besar I Wayan Agus Adi Ariama',
  },

  religiousQuote: {
    sloka:
      'Bhadraṁ karṇebhiḥ śṛṇuyāma devāḥ, bhadraṁ paśyemākṣabhir yajatrāḥ, sthirair aṅgais tuṣṭuvāṁsas tanūbhiḥ, vyaśema devahitaṁ yad āyuḥ.',
    source: '(Yajur Veda 19.9)',
    translation:
      'Ya Tuhan Yang Maha Suci, semoga dengan telinga ini ia senantiasa mendengar kebaikan, dengan mata ini ia selalu melihat kebajikan, dan dengan tubuh yang kokoh ia menjalani seluruh kehidupan yang dianugerahkan oleh Tuhan.',
  },

  quotes: {
    greeting: 'Om Swastiastu',
    introText:
      'Atas Asung Kertha Wara Nugraha Ida Sang Hyang Widhi Wasa/Tuhan Yang Maha Esa kami bermaksud mengundang Bapak/Ibu/Saudara/i pada Upacara Manusa Yadnya Tigang Sasih (3 Bulanan) Putra kami.',
    sloka:
      'Bhadraṁ karṇebhiḥ śṛṇuyāma devāḥ, bhadraṁ paśyemākṣabhir yajatrāḥ, sthirair aṅgais tuṣṭuvāṁsas tanūbhiḥ, vyaśema devahitaṁ yad āyuḥ.',
    slokaSource: '— (Yajur Veda 19.9)',
    slokaMeaning:
      'Ya Tuhan Yang Maha Suci, semoga dengan telinga ini ia senantiasa mendengar kebaikan, dengan mata ini ia selalu melihat kebajikan, dan dengan tubuh yang kokoh ia menjalani seluruh kehidupan yang dianugerahkan oleh Tuhan.',
  },

  greetings: {
    omSwastiastu: 'Om Swastiastu',
    intro:
      'Atas Asung Kertha Wara Nugraha Ida Sang Hyang Widhi Wasa/Tuhan Yang Maha Esa kami bermaksud mengundang Bapak/Ibu/Saudara/i pada Upacara Manusa Yadnya Tigang Sasih (3 Bulanan) Putra kami.',
    closingNote:
      'Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/ Ibu/ Saudara/i berkenan hadir untuk memberikan doa restu.\n\nAtas kehadiran dan doa restunya kami ucapkan terimakasih',
    omShanti: 'Om Shanti Shanti Shanti Om',
    maturSuksma: 'Matur Suksma',
  },

  closing: {
    appreciationText:
      'Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/ Ibu/ Saudara/i berkenan hadir untuk memberikan doa restu.',
    thankYouText: 'Atas kehadiran dan doa restunya kami ucapkan terimakasih',
    salamClosing: 'Om Shanti Shanti Shanti Om',
    familySignature: 'Keluarga Besar I Wayan Agus Adi Ariama',
    maturSuksma: 'Matur Suksma',
    credits: 'mapradainvitation',
    creditsUrl: 'https://mapradainvitation.com',
    socialLinks: {
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
      youtube: 'https://youtube.com',
      whatsapp: 'https://wa.me/6281234567890',
    },
  },

  gallery: galleryData,

  media: {
    coverPhoto: '/images/gavin_portrait.jpg',
    introPhoto: '/images/gavin_gallery_1.jpg',
    gallery: galleryData,
    audioUrl: '/audio/palawara-backsound.mp3',
    audioTitle: 'Palawara - Ceremoni Bali Lounge',
  },

  audio: {
    src: '/audio/palawara-backsound.mp3',
    title: 'Palawara - Ceremoni Bali Lounge',
  },

  initialWishes: wishesData,
  initialGreetings: wishesData,
};
