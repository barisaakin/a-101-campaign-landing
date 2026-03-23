import { useState } from 'react';
import type { CampaignResult } from '../types';

const BRAND = '#00AECD';

interface Props { results: CampaignResult[]; }

const SEG: Record<string, { pill: string; dot: string; bar: string }> = {
  'Sadık Müşteri':  { pill: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200', dot: 'bg-emerald-400', bar: '#34d399' },
  'VIP Müşteri':    { pill: 'bg-violet-50 text-violet-700 ring-1 ring-violet-200',    dot: 'bg-violet-500',  bar: '#8b5cf6' },
  'Ara Sıra Gelen': { pill: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200',             dot: 'bg-sky-400',     bar: '#38bdf8' },
  'Yeni Müşteri':   { pill: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',       dot: 'bg-amber-400',   bar: '#fbbf24' },
  'Risk Grubu':     { pill: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',          dot: 'bg-rose-400',    bar: '#fb7185' },
};

function StatCard({ value, label, color, delay }: { value: string | number; label: string; color: string; delay: number }) {
  return (
    <div
      className="relative bg-white rounded-2xl overflow-hidden animate-slide-up"
      style={{ border: '1.5px solid #f1f5f9', animationDelay: `${delay}ms`, boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}
    >
      <div className="h-0.5 w-full" style={{ background: `linear-gradient(90deg, ${color}, ${color}66)` }} />
      <div className="px-4 py-3.5">
        <div className="text-2xl font-black text-gray-900 tabular-nums">{value}</div>
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mt-0.5">{label}</div>
      </div>
      <div className="absolute bottom-0 right-0 w-12 h-12 rounded-tl-full opacity-[0.06]" style={{ backgroundColor: color }} />
    </div>
  );
}

export default function CampaignOutput({ results }: Props) {
  const [copied,   setCopied]   = useState(false);
  const [showJson, setShowJson] = useState(false);

  const fanCount = results.filter((r) => r.urunFanatik).length;
  const segCount = new Set(results.map((r) => r.segment)).size;
  const maxDisc  = Math.max(...results.map((r) => parseInt(r.indirimOrani, 10)));

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(results, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const handleDownload = () => {
    const b = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
    const u = URL.createObjectURL(b);
    const a = document.createElement('a');
    a.href = u; a.download = `kampanya-${Date.now()}.json`; a.click();
    URL.revokeObjectURL(u);
  };

  return (
    <div className="space-y-3 animate-slide-up">

      {/* ── Hero banner ── */}
      <div
        className="relative rounded-2xl overflow-hidden px-6 py-5"
        style={{ background: `linear-gradient(135deg, ${BRAND} 0%, #0082a0 100%)` }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, #fff 0%, transparent 60%)' }} />
        <div className="relative flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold text-white opacity-70 uppercase tracking-widest">Kampanya Oluşturuldu</span>
            </div>
            <h2 className="text-lg font-black text-white truncate">{results[0]?.urunAdi}</h2>
            <p className="text-sm text-white opacity-60 mt-0.5">{results[0]?.urunKategorisi} · {results[0]?.altKategori}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-3xl font-black text-white">{results.length}</div>
            <div className="text-xs text-white opacity-60 font-medium">Müşteri</div>
          </div>
        </div>
        <div className="relative flex flex-wrap gap-1.5 mt-3">
          {[results[0]?.stokTuketimSuresi, results[0]?.tüketilecekStokAdedi].map((t) => (
            <span key={t} className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ backgroundColor: 'rgba(255,255,255,0.18)', color: '#fff' }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <StatCard value={results.length} label="Hedef Müşteri"  color={BRAND}    delay={0}   />
        <StatCard value={fanCount}       label="Ürün Fanatiği"  color="#8b5cf6"  delay={50}  />
        <StatCard value={segCount}       label="Segment"        color="#f59e0b"  delay={100} />
        <StatCard value={`%${maxDisc}`}  label="Maks. İndirim" color="#10b981"  delay={150} />
      </div>

      {/* ── Müşteri listesi ── */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
        style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>

        {/* Toolbar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-800">Müşteri Listesi</span>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full font-medium">
              {results.length} kayıt
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setShowJson(!showJson)}
              className="px-2.5 py-1.5 text-xs font-medium text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              {showJson ? '▲ JSON' : '▼ JSON'}
            </button>
            <button onClick={handleCopy}
              className="px-2.5 py-1.5 text-xs font-medium border rounded-lg transition-all"
              style={copied
                ? { color: '#059669', borderColor: '#bbf7d0', backgroundColor: '#f0fdf4' }
                : { color: '#6b7280', borderColor: '#e5e7eb' }}>
              {copied ? '✓ Kopyalandı' : 'Kopyala'}
            </button>
            <button onClick={handleDownload}
              className="px-3 py-1.5 text-xs font-semibold text-white rounded-lg"
              style={{ backgroundColor: BRAND }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#0096B5')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = BRAND)}>
              İndir
            </button>
          </div>
        </div>

        {/* JSON */}
        {showJson && (
          <div className="border-b border-gray-100 overflow-auto max-h-40 bg-[#0d1117] animate-slide-down">
            <pre className="text-xs text-[#79c0ff] p-4 font-mono leading-relaxed">
              {JSON.stringify(results.slice(0, 2), null, 2)}
              {results.length > 2 ? `\n// ... ${results.length - 2} kayıt daha` : ''}
            </pre>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Müşteri ID</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Segment</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Reaksiyon</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Fanatik</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">İndirim</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Hedef Kitle</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => {
                const seg = SEG[r.segment];
                const isEven = i % 2 === 0;
                return (
                  <tr
                    key={r.musteriId}
                    className="hover:bg-slate-50 transition-colors duration-100 animate-fade-in"
                    style={{
                      backgroundColor: isEven ? '#fff' : '#fafbfc',
                      animationDelay: `${i * 25}ms`,
                    }}
                  >
                    <td className="px-5 py-3 border-b border-gray-50">
                      <code className="text-xs font-mono font-semibold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {r.musteriId}
                      </code>
                    </td>
                    <td className="px-5 py-3 border-b border-gray-50">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${seg?.pill ?? ''}`}>
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${seg?.dot ?? 'bg-gray-300'}`} />
                        {r.segment}
                      </span>
                    </td>
                    <td className="px-5 py-3 border-b border-gray-50 text-sm text-gray-700 font-medium whitespace-nowrap">
                      {r.kampanyaReaksiyonSuresi}
                    </td>
                    <td className="px-5 py-3 border-b border-gray-50">
                      {r.urunFanatik
                        ? <span className="text-xs font-semibold text-violet-700 bg-violet-50 px-2.5 py-1 rounded-full ring-1 ring-violet-200">Evet</span>
                        : <span className="text-gray-300 font-medium">—</span>
                      }
                    </td>
                    <td className="px-5 py-3 border-b border-gray-50">
                      <span className="text-sm font-black tabular-nums" style={{ color: BRAND }}>%{r.indirimOrani}</span>
                    </td>
                    <td className="px-5 py-3 border-b border-gray-50 text-xs text-gray-500 whitespace-nowrap">
                      {r.hedefKitle}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-2.5 bg-gray-50 border-t border-gray-100 flex justify-between">
          <span className="text-xs text-gray-400">{results[0]?.olusturmaTarihi}</span>
          <span className="text-xs text-gray-400">{results.length} müşteri · {fanCount} fanatik</span>
        </div>
      </div>
    </div>
  );
}
