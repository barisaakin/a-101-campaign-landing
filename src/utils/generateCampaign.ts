import type { CampaignResult, CustomerSegment, FormState } from '../types';
import { CATEGORIES } from '../data/categories';

const SEGMENTS: CustomerSegment[] = [
  'Sadık Müşteri',
  'VIP Müşteri',
  'Ara Sıra Gelen',
  'Yeni Müşteri',
  'Risk Grubu',
];

const REACTION_TIMES = ['24 Saat', '48 Saat', '72 Saat', '1 Hafta', '3 Gün'];
const DISCOUNTS = ['10', '15', '20', '25', '30'];
const TARGET_AUDIENCES = [
  'Düzenli Alıcılar',
  'Yüksek Harcamalılar',
  'Kategori Tutkunları',
  'Sezonluk Alışveriş Yapanlar',
  'Fırsat Avcıları',
];

function generateCustomerId(index: number): string {
  const base = 100000 + index * 7919;
  return `MST-${base.toString().padStart(6, '0')}`;
}

function generateCampaignCode(categoryId: string, index: number): string {
  const prefix = categoryId.toUpperCase().slice(0, 3);
  const num = (2024001 + index).toString();
  return `KMP-${prefix}-${num}`;
}

function getHedefKitle(segment: CustomerSegment, categoryLabel: string): string {
  const map: Record<CustomerSegment, string> = {
    'Sadık Müşteri': `${categoryLabel} Düzenli Alıcılar`,
    'VIP Müşteri': 'Premium Segment',
    'Ara Sıra Gelen': 'Reaktivasyon Hedefi',
    'Yeni Müşteri': 'Onboarding Segmenti',
    'Risk Grubu': 'Kayıp Önleme',
  };
  return map[segment] || TARGET_AUDIENCES[0];
}

export function generateCampaignResults(form: FormState): CampaignResult[] {
  const category = CATEGORIES.find((c) => c.id === form.mainCategory);
  const subCategory = category?.subCategories.find((s) => s.id === form.subCategory);

  const categoryLabel = category?.label ?? form.mainCategory;
  const subCategoryLabel = subCategory?.label ?? form.subCategory;

  const results: CampaignResult[] = [];
  const now = new Date();
  const dateStr = now.toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  const isFanatic = (segment: CustomerSegment, index: number) => {
    if (segment === 'Sadık Müşteri' || segment === 'VIP Müşteri') return true;
    if (segment === 'Ara Sıra Gelen') return index % 3 === 0;
    return false;
  };

  for (let i = 0; i < 8; i++) {
    const segment = SEGMENTS[i % SEGMENTS.length];
    const reactionTime = REACTION_TIMES[i % REACTION_TIMES.length];
    const discount = DISCOUNTS[i % DISCOUNTS.length];

    results.push({
      musteriId: generateCustomerId(i + 1),
      segment,
      kampanyaReaksiyonSuresi: reactionTime,
      urunFanatik: isFanatic(segment, i),
      urunKategorisi: categoryLabel,
      altKategori: subCategoryLabel,
      urunAdi: form.productName,
      stokTuketimSuresi: `${form.consumptionRange} Gün`,
      tüketilecekStokAdedi: `${form.stockRange} Adet`,
      kampanyaKodu: generateCampaignCode(form.mainCategory, i),
      olusturmaTarihi: dateStr,
      indirimOrani: discount,
      hedefKitle: getHedefKitle(segment, categoryLabel),
    });
  }

  return results;
}
