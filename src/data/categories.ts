import type { Category } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'gida',
    label: 'Gıda',
    icon: '🛒',
    subCategories: [
      { id: 'sut-urunleri', label: 'Süt & Süt Ürünleri' },
      { id: 'meyve-sebze', label: 'Meyve & Sebze' },
      { id: 'et-tavuk', label: 'Et & Tavuk' },
      { id: 'unlu-mamuller', label: 'Unlu Mamuller' },
      { id: 'konserve-hazir', label: 'Konserve & Hazır Gıda' },
      { id: 'bakliyat-tahil', label: 'Bakliyat & Tahıl' },
    ],
  },
  {
    id: 'icecek',
    label: 'İçecek',
    icon: '🥤',
    subCategories: [
      { id: 'gazli-icecek', label: 'Gazlı İçecekler' },
      { id: 'meyve-suyu', label: 'Meyve Suları' },
      { id: 'su-dogal', label: 'Su & Doğal İçecekler' },
      { id: 'cay-kahve', label: 'Çay & Kahve' },
      { id: 'enerji-icecek', label: 'Enerji İçecekleri' },
    ],
  },
  {
    id: 'atistirmalik',
    label: 'Atıştırmalık',
    icon: '🍫',
    subCategories: [
      { id: 'cikolata-seker', label: 'Çikolata & Şeker' },
      { id: 'cips-kraker', label: 'Cips & Kraker' },
      { id: 'kuruyemis', label: 'Kuruyemiş' },
      { id: 'biskuvi-gofret', label: 'Bisküvi & Gofret' },
    ],
  },
  {
    id: 'temizlik',
    label: 'Temizlik',
    icon: '🧼',
    subCategories: [
      { id: 'ev-temizlik', label: 'Ev Temizlik Ürünleri' },
      { id: 'kisisel-bakim', label: 'Kişisel Bakım' },
      { id: 'deterjan', label: 'Deterjan & Çamaşır' },
      { id: 'kagit-urunleri', label: 'Kağıt Ürünleri' },
    ],
  },
  {
    id: 'elektronik',
    label: 'Elektronik',
    icon: '📱',
    subCategories: [
      { id: 'kucuk-ev-aletleri', label: 'Küçük Ev Aletleri' },
      { id: 'aksesuar', label: 'Aksesuar & Kablo' },
      { id: 'pil-sarj', label: 'Pil & Şarj Ürünleri' },
    ],
  },
  {
    id: 'ev-yasam',
    label: 'Ev & Yaşam',
    icon: '🏠',
    subCategories: [
      { id: 'mutfak-gerecleri', label: 'Mutfak Gereçleri' },
      { id: 'dekorasyon', label: 'Dekorasyon' },
      { id: 'tekstil', label: 'Tekstil & Havlu' },
    ],
  },
];

export const CONSUMPTION_RANGES = [
  { value: '1-5' as const, label: '1-5 Gün', description: 'Hızlı tüketim', color: 'red' },
  { value: '5-10' as const, label: '5-10 Gün', description: 'Orta tüketim', color: 'orange' },
  { value: '10-15' as const, label: '10-15 Gün', description: 'Yavaş tüketim', color: 'green' },
];

export const STOCK_RANGES = [
  { value: '0-50' as const, label: '0-50 Adet', badge: 'Az Stok' },
  { value: '50-100' as const, label: '50-100 Adet', badge: 'Orta Stok' },
  { value: '100-150' as const, label: '100-150 Adet', badge: 'İyi Stok' },
  { value: '150-200' as const, label: '150-200 Adet', badge: 'Yüksek Stok' },
];
