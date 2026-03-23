export interface SubCategory {
  id: string;
  label: string;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
  subCategories: SubCategory[];
}

export type ConsumptionRange = '1-5' | '5-10' | '10-15';
export type StockRange = '0-200' | '200-500' | '500-1000' | '1000+';

export type CustomerSegment =
  | 'Sadık Müşteri'
  | 'Ara Sıra Gelen'
  | 'Yeni Müşteri'
  | 'Risk Grubu'
  | 'VIP Müşteri';

export interface CampaignResult {
  musteriId: string;
  segment: CustomerSegment;
  kampanyaReaksiyonSuresi: string;
  urunFanatik: boolean;
  urunKategorisi: string;
  altKategori: string;
  urunAdi: string;
  stokTuketimSuresi: string;
  tüketilecekStokAdedi: string;
  kampanyaKodu: string;
  olusturmaTarihi: string;
  indirimOrani: string;
  hedefKitle: string;
}

export interface FormState {
  mainCategory: string;
  subCategory: string;
  productName: string;
  consumptionRange: ConsumptionRange | '';
  stockRange: StockRange | '';
}
