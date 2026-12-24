export interface MenuLink {
  label: string
  to: string
  icon?: string
}

export interface MenuSection {
  label: string
  category: string
  heading: string
  links: MenuLink[]
}

export interface MenuTab {
  label: string
  sections: MenuSection[]
}

const spec = (category: string, label: string, value: string, icon: string): MenuLink => ({
  label,
  icon,
  to: `/category/${category}?spec=${encodeURIComponent(value)}`,
})
const size = (label: string, range: string): MenuLink => ({ label, icon: 'monitor', to: `/category/monitorler?size=${range}` })
const section = (label: string, category: string, heading: string, links: MenuLink[]): MenuSection => ({ label, category, heading, links })

const laptops = section('Ev ve İş', 'dizustu-bilgisayarlar', 'ÖZELLİKLER', [
  spec('dizustu-bilgisayarlar', 'OLED ekranlı', 'OLED', 'monitor'),
  spec('dizustu-bilgisayarlar', 'FHD IPS ekranlı', 'FHD IPS', 'monitor'),
  spec('dizustu-bilgisayarlar', '14 çekirdekli', '14 çekirdek', 'cpu'),
])
const gaming = section('Oyun', 'oyun-bilgisayarlari', 'ÖZELLİKLER', [
  spec('oyun-bilgisayarlari', '240Hz ekran', '240Hz', 'zap'),
  spec('oyun-bilgisayarlari', '165Hz ekran', '165Hz', 'zap'),
  spec('oyun-bilgisayarlari', '144Hz ekran', '144Hz', 'zap'),
])

export const MENU_TABS: MenuTab[] = [
  {
    label: 'Mobil / Oyun El Bilgisayarı',
    sections: [
      section('Akıllı Telefon', 'akilli-telefonlar', 'ÖZELLİKLER', [
        spec('akilli-telefonlar', 'Katlanabilir', 'Katlanabilir', 'smartphone'),
        spec('akilli-telefonlar', 'AMOLED ekran', 'AMOLED', 'smartphone'),
        spec('akilli-telefonlar', '108 MP kamera', '108 MP', 'smartphone'),
      ]),
    ],
  },
  { label: 'Dizüstü Bilgisayar', sections: [laptops, gaming] },
  {
    label: 'Monitör / Masaüstü Bilgisayar',
    sections: [
      section('Monitör', 'monitorler', 'EKRAN BOYUTU', [
        size('23" - 26.9"', '23-26.9'),
        size('27" - 30.9"', '27-30.9'),
        size('31" - 34.9"', '31-34.9'),
        size('35" ve üstü', '35-99'),
      ]),
      section('Masaüstü Bilgisayarlar', 'masaustu-bilgisayarlar', 'KASA TİPİ', [
        spec('masaustu-bilgisayarlar', 'Hepsi bir arada', 'Hepsi bir arada', 'monitor'),
        spec('masaustu-bilgisayarlar', 'Orta kule', 'Orta kule', 'server'),
        spec('masaustu-bilgisayarlar', 'Mini kule', 'Mini kule', 'server'),
        spec('masaustu-bilgisayarlar', 'Küp', 'Küp', 'server'),
      ]),
    ],
  },
  {
    label: 'Anakart / Donanım',
    sections: [
      section('Anakartlar', 'anakartlar', 'BOYUT', [
        spec('anakartlar', 'Micro-ATX', 'Micro-ATX', 'cpu'),
        spec('anakartlar', 'Mini-ITX', 'Mini-ITX', 'cpu'),
        spec('anakartlar', 'DDR5 destekli', 'DDR5', 'cpu'),
      ]),
      section('Ekran Kartları', 'ekran-kartlari', 'BELLEK', [
        spec('ekran-kartlari', 'GDDR6X', 'GDDR6X', 'zap'),
        spec('ekran-kartlari', '12 GB', '12 GB', 'zap'),
        spec('ekran-kartlari', '16 GB', '16 GB', 'zap'),
      ]),
    ],
  },
  {
    label: 'Ağ Ürünleri / IoT / Sunucu',
    sections: [
      section('Ağ Ürünleri', 'ag-urunleri', 'TEKNOLOJİ', [
        spec('ag-urunleri', 'Wi-Fi 7', 'Wi-Fi 7', 'wifi'),
        spec('ag-urunleri', 'Wi-Fi 6E', 'Wi-Fi 6E', 'wifi'),
        spec('ag-urunleri', 'Mesh sistemleri', 'Mesh', 'wifi'),
        spec('ag-urunleri', 'Switch', 'Switch', 'server'),
      ]),
    ],
  },
  {
    label: 'Aksesuar',
    sections: [
      section('Klavye ve Mouse', 'klavye-mouse', 'ÜRÜN TİPİ', [
        spec('klavye-mouse', 'Klavye', 'Klavye', 'mouse'),
        spec('klavye-mouse', 'Mouse', 'Mouse', 'mouse'),
        spec('klavye-mouse', 'Webcam', 'Webcam', 'mouse'),
      ]),
      section('Kulaklık ve Ses', 'kulaklik-ses', 'ÜRÜN TİPİ', [
        spec('kulaklik-ses', 'Kulaklık', 'Kulaklık', 'headphones'),
        spec('kulaklik-ses', 'TWS', 'TWS', 'headphones'),
        spec('kulaklik-ses', 'Hoparlör', 'Hoparlör', 'headphones'),
      ]),
    ],
  },
]
