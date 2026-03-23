import { useState, useMemo } from 'react';
import type { FormState } from '../types';
import { CATEGORIES, CONSUMPTION_RANGES, STOCK_RANGES } from '../data/categories';
import { generateCampaignResults } from '../utils/generateCampaign';
import CategoryPicker from './CategoryPicker';
import ChipPicker from './ChipPicker';
import TextField from './TextField';
import RangeSelector from './RangeSelector';
import CampaignOutput from './CampaignOutput';

const BRAND = '#00AECD';

const EMPTY: FormState = {
  mainCategory: '',
  subCategory: '',
  productName: '',
  consumptionRange: '',
  stockRange: '',
};

/* ─── Section wrapper ─── */
function Section({
  step,
  title,
  subtitle,
  active,
  done,
  children,
}: {
  step: number;
  title: string;
  subtitle?: string;
  active: boolean;
  done: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-2xl border transition-all duration-300"
      style={{
        borderColor: done ? `${BRAND}50` : active ? `${BRAND}80` : '#e2e8f0',
        backgroundColor: active || done ? '#fff' : '#fafafa',
        opacity: !active && !done ? 0.5 : 1,
      }}
    >
      {/* Section header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b" style={{ borderColor: active || done ? '#f1f5f9' : '#f1f5f9' }}>
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all duration-300"
          style={
            done
              ? { backgroundColor: BRAND, color: '#fff' }
              : active
              ? { backgroundColor: `${BRAND}18`, color: BRAND, border: `2px solid ${BRAND}` }
              : { backgroundColor: '#f1f5f9', color: '#94a3b8', border: '2px solid #e2e8f0' }
          }
        >
          {done ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : step}
        </div>
        <div>
          <p className="text-sm font-bold" style={{ color: active || done ? '#1e293b' : '#94a3b8' }}>{title}</p>
          {subtitle && <p className="text-xs" style={{ color: active || done ? '#94a3b8' : '#cbd5e1' }}>{subtitle}</p>}
        </div>
      </div>

      {/* Section body */}
      {(active || done) && (
        <div className="px-5 py-4 animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );
}

export default function CampaignForm() {
  const [form,    setForm]    = useState<FormState>(EMPTY);
  const [results, setResults] = useState<ReturnType<typeof generateCampaignResults> | null>(null);
  const [loading, setLoading] = useState(false);

  const done = useMemo(() => {
    if (!form.mainCategory)       return 0;
    if (!form.subCategory)        return 1;
    if (!form.productName.trim()) return 2;
    if (!form.consumptionRange)   return 3;
    if (!form.stockRange)         return 4;
    return 5;
  }, [form]);

  const valid   = done === 5;
  const selCat  = CATEGORIES.find((c) => c.id === form.mainCategory);
  const subOpts = selCat?.subCategories.map((s) => ({ value: s.id, label: s.label })) ?? [];

  const reset = () => { setForm(EMPTY); setResults(null); };

  const generate = async () => {
    if (!valid) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 650));
    setResults(generateCampaignResults(form));
    setLoading(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">

      {/* Page header */}
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="text-xs text-gray-400 mb-1">Anasayfa › Kampanyalar › <span style={{ color: BRAND }} className="font-semibold">Yeni Kampanya</span></p>
          <h1 className="text-xl font-black text-gray-900">Kampanya Oluştur</h1>
          <p className="text-sm text-gray-400 mt-0.5">Her adımı tamamlayın, kampanya otomatik hazırlanır.</p>
        </div>
        {done > 0 && (
          <button onClick={reset} className="text-xs text-gray-400 hover:text-gray-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-gray-100">
            Sıfırla
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 items-start">

        {/* ══ LEFT: Form ══ */}
        <div className="xl:col-span-2 flex flex-col gap-3">

          {/* Progress */}
          <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gray-500">Tamamlanma</span>
              <span className="text-xs font-bold" style={{ color: BRAND }}>{done}/5 adım</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${(done / 5) * 100}%`, backgroundColor: BRAND }}
              />
            </div>
            <div className="flex justify-between mt-2">
              {['Kategori', 'Alt Kategori', 'Ürün', 'Tüketim', 'Stok'].map((s, i) => (
                <span
                  key={s}
                  className="text-xs font-medium"
                  style={{ color: i < done ? BRAND : '#cbd5e1' }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Step 1 — Ana Kategori */}
          <Section step={1} title="Ana Kategori" subtitle="Ürünün ait olduğu kategori" active={done >= 0} done={done > 0}>
            <CategoryPicker
              categories={CATEGORIES}
              value={form.mainCategory}
              onChange={(v) => { setForm({ ...EMPTY, mainCategory: v }); setResults(null); }}
            />
          </Section>

          {/* Step 2 — Alt Kategori */}
          <Section step={2} title="Alt Kategori" subtitle="Kategori altındaki bölüm" active={done >= 1} done={done > 1}>
            <ChipPicker
              options={subOpts}
              value={form.subCategory}
              onChange={(v) => { setForm((f) => ({ ...f, subCategory: v, productName: '', consumptionRange: '', stockRange: '' })); setResults(null); }}
            />
          </Section>

          {/* Step 3 — Ürün Adı */}
          <Section step={3} title="Ürün Adı" subtitle="Kampanya uygulanacak ürün" active={done >= 2} done={done > 2}>
            <TextField
              label=""
              value={form.productName}
              onChange={(v) => { setForm((f) => ({ ...f, productName: v, consumptionRange: '', stockRange: '' })); setResults(null); }}
              placeholder="ör. Sütaş Tam Yağlı Süt 1L"
            />
          </Section>

          {/* Step 4 — Tüketim Süresi */}
          <Section step={4} title="Stok Tüketim Süresi" subtitle="Stokun kaç günde tüketileceği" active={done >= 3} done={done > 3}>
            <RangeSelector
              label=""
              value={form.consumptionRange}
              onChange={(v) => { setForm((f) => ({ ...f, consumptionRange: v as FormState['consumptionRange'], stockRange: '' })); setResults(null); }}
              options={CONSUMPTION_RANGES}
              cols={3}
            />
          </Section>

          {/* Step 5 — Stok Adedi */}
          <Section step={5} title="Tüketilecek Stok Adedi" subtitle="Tüketilmesi hedeflenen adet aralığı" active={done >= 4} done={done > 4}>
            <RangeSelector
              label=""
              value={form.stockRange}
              onChange={(v) => { setForm((f) => ({ ...f, stockRange: v as FormState['stockRange'] })); setResults(null); }}
              options={STOCK_RANGES}
              cols={2}
            />
          </Section>

          {/* CTA */}
          <button
            onClick={generate}
            disabled={!valid || loading}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold transition-all duration-200 select-none"
            style={
              valid && !loading
                ? { backgroundColor: BRAND, color: '#fff', boxShadow: `0 6px 20px ${BRAND}55` }
                : { backgroundColor: '#f1f5f9', color: '#94a3b8', cursor: 'not-allowed' }
            }
            onMouseEnter={(e) => { if (valid && !loading) { e.currentTarget.style.backgroundColor = '#0096B5'; e.currentTarget.style.boxShadow = `0 8px 24px ${BRAND}70`; } }}
            onMouseLeave={(e) => { if (valid && !loading) { e.currentTarget.style.backgroundColor = BRAND; e.currentTarget.style.boxShadow = `0 6px 20px ${BRAND}55`; } }}
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Oluşturuluyor…
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Kampanya Oluştur
              </>
            )}
          </button>

          {/* Özet */}
          {valid && (
            <div
              className="rounded-2xl border overflow-hidden animate-fade-in"
              style={{ borderColor: `${BRAND}30` }}
            >
              <div className="px-5 py-3 flex items-center gap-2" style={{ background: `linear-gradient(135deg, ${BRAND}18, ${BRAND}08)` }}>
                <div className="w-1 h-4 rounded-full" style={{ backgroundColor: BRAND }} />
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: BRAND }}>Kampanya Özeti</span>
              </div>
              <div className="bg-white px-5 py-4 divide-y divide-gray-50">
                {[
                  ['Ana Kategori',  selCat?.label ?? ''],
                  ['Alt Kategori',  subOpts.find((s) => s.value === form.subCategory)?.label ?? ''],
                  ['Ürün',          form.productName],
                  ['Tüketim',       `${form.consumptionRange} gün`],
                  ['Stok',          `${form.stockRange} adet`],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between py-2.5 gap-4">
                    <span className="text-xs text-gray-400 font-medium shrink-0">{k}</span>
                    <span className="text-xs font-semibold text-gray-800 text-right truncate">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ══ RIGHT: Output ══ */}
        <div className="xl:col-span-3">
          {results ? (
            <CampaignOutput results={results} />
          ) : (
            <div
              className="min-h-[520px] flex flex-col items-center justify-center text-center
                         bg-white rounded-2xl border-2 border-dashed border-gray-200 px-8 py-16"
            >
              {/* Placeholder graphic */}
              <div className="relative mb-6">
                <div
                  className="w-20 h-20 rounded-3xl flex items-center justify-center"
                  style={{ backgroundColor: `${BRAND}12` }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                    className="w-10 h-10" style={{ color: BRAND }}>
                    <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z" />
                    <polyline points="13 2 13 9 20 9" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                </div>
                {/* Orbiting dots */}
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white" style={{ backgroundColor: '#8b5cf6' }} />
                <div className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: '#f59e0b' }} />
              </div>

              <h3 className="text-base font-bold text-gray-700 mb-1.5">Kampanya Hazır Değil</h3>
              <p className="text-sm text-gray-400 max-w-xs leading-relaxed mb-6">
                Sol taraftaki adımları doldurun.{' '}
                <span className="font-semibold" style={{ color: BRAND }}>Kampanya Oluştur</span>'a
                tıkladığınızda müşteri segmentleri burada listelenir.
              </p>

              <div className="flex flex-wrap gap-2 justify-center">
                {['Segment Analizi', 'Fanatik Tespiti', 'Reaksiyon Süresi', 'İndirim Oranı'].map((t) => (
                  <span key={t} className="px-3 py-1 bg-gray-50 text-gray-400 text-xs font-medium rounded-full border border-gray-100">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
