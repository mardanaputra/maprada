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
    src: '/images/baskara_gallery_1.jpg',
    url: '/images/baskara_gallery_1.jpg',
    alt: 'I Putu Baskara Yudha Mahendra berbusana adat Bali',
    title: 'Upacara Tigang Sasih Baskara',
    caption: 'Tedung agung, wayang, kendang & barong Bali',
  },
  {
    id: 'g2',
    src: '/images/baskara_gallery_2.jpg',
    url: '/images/baskara_gallery_2.jpg',
    alt: 'Baskara dengan pose tangan sembah menyambut doa',
    title: 'Sembah Doa & Kasih Sayang',
    caption: 'Penuh ketenangan dan karahayuan',
  },
  {
    id: 'g3',
    src: '/images/baskara_gallery_3.jpg',
    url: '/images/baskara_gallery_3.jpg',
    alt: 'Senyuman teduh I Putu Baskara Yudha Mahendra',
    title: 'Senyuman Teduh Baskara',
    caption: 'Momen berharga dalam upacara adat Bali',
  },
  {
    id: 'g4',
    src: '/images/baskara_gallery_4.jpg',
    url: '/images/baskara_gallery_4.jpg',
    alt: 'Potret tegak manis Baskara dengan udeng Bali',
    title: 'Potret Manis Baskara',
    caption: 'Berbusana kamen, saput songket & udeng keemasan',
  },
];

const wishesData: GuestbookEntry[] = [
  {
    id: '1',
    name: 'Saya',
    attendance: 'Saya akan hadir',
    message: 'Selamat',
    timestamp: 'Baru saja',
  },
  {
    id: '2',
    name: 'Keluarga Buleleng',
    attendance: 'Saya akan hadir',
    message: 'Rahajeng nyanggra Upacara Tigang Sasih untuk adik Baskara tercinta. Dumogi dados putra sane suputra lan berbakti.',
    timestamp: '30 menit yang lalu',
  },
  {
    id: '3',
    name: 'Bli Wayan & Keluarga',
    attendance: 'Saya akan hadir',
    message: 'Rahajeng nyanggra Upacara Tigang Sasih nggih adik Baskara. Dumogi setata kenak, dados putra sane suputra, lan ngicenin karahayuan ring kulawarga.',
    timestamp: '2 jam yang lalu',
  },
  {
    id: '4',
    name: 'Kadek Ayu Lestari',
    attendance: 'Saya akan hadir',
    message: 'Selamat 3 bulanan untuk dek Baskara yang ganteng. Semoga tumbuh sehat, pintar, dan berbakti kepada orang tua.',
    timestamp: '3 jam yang lalu',
  },
];

export const invitationData: InvitationData = {
  child: {
    fullName: 'I Putu Baskara Yudha Mahendra',
    nickname: 'Baskara',
    gender: 'Laki-laki',
    birthDate: '16 September 2026',
    birthDateFormatted: 'Rabu, 16 September 2026',
    profilePhoto: '/images/baskara_portrait.jpg',
    heroPhoto: '/images/baskara_full.jpg',
    ceremonyName: 'Upacara Manusa Yadnya Tigang Sasih (3 Bulanan)',
    parents: {
      father: 'Komang Wahyu Ari Suputra',
      mother: 'Kadek Erina Satyani',
    },
    familySignature: 'Keluarga Besar Komang Wahyu Ari Suputra',
  },

  ceremony: {
    title: 'Undangan Tigang Sasih',
    subTitle: 'Upacara Manusa Yadnya Tigang Sasih (3 Bulanan)',
    day: 'Rabu',
    dateFormatted: '30 Desember 2026',
    dateFull: 'Rabu, 30 Desember 2026',
    time: '14.00 WITA - Selesai',
    venueName: 'Rumah Kediaman',
    venueAddress: 'Br. Dinas Segara, Desa Giri Emas, Kecamatan Sawan, Buleleng',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Br.+Dinas+Segara,+Desa+Giri+Emas,+Kecamatan+Sawan,+Buleleng',
    targetIsoDate: '2026-12-30T14:00:00+08:00',
  },

  event: {
    title: 'Undangan Tigang Sasih',
    day: 'Rabu',
    dateFormatted: 'Rabu, 30 Desember 2026',
    dateOnly: '30 Desember 2026',
    time: '14.00 WITA - Selesai',
    targetDateTime: '2026-12-30T14:00:00+08:00',
    address: 'Br. Dinas Segara, Desa Giri Emas, Kecamatan Sawan, Buleleng',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Br.+Dinas+Segara,+Desa+Giri+Emas,+Kecamatan+Sawan,+Buleleng',
  },

  parents: {
    father: 'Komang Wahyu Ari Suputra',
    mother: 'Kadek Erina Satyani',
    bigFamily: 'Keluarga Besar Komang Wahyu Ari Suputra',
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
    familySignature: 'Keluarga Besar Komang Wahyu Ari Suputra',
    maturSuksma: 'Matur Suksma',
    credits: 'Undangan Digital Bali',
    creditsUrl: 'https://undangandigitalbali.com',
    socialLinks: {
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
      youtube: 'https://youtube.com',
      whatsapp: 'https://wa.me/6281234567890',
    },
  },

  gallery: galleryData,

  media: {
    coverPhoto: '/images/baskara_portrait.jpg',
    introPhoto: '/images/baskara_full.jpg',
    gallery: galleryData,
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=gamelan-traditional-ambient-112194.mp3',
    audioTitle: 'Gamelan Rindik Bali - Suasana Damai',
  },

  audio: {
    src: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=gamelan-traditional-ambient-112194.mp3',
    title: 'Alunan Rindik Tradisional Bali',
  },

  initialWishes: wishesData,
  initialGreetings: wishesData,
};
