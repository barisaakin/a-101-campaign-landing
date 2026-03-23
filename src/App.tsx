import Header from './components/Header';
import CampaignForm from './components/CampaignForm';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f0f2f5] font-sans">
      <Header />
      <main>
        <CampaignForm />
      </main>
      <footer className="py-6 text-center text-xs text-gray-400">
        © 2026 A-101 Yurtiçi Mağazacılık A.Ş. · Kampanya Yönetim Sistemi v1.0
      </footer>
    </div>
  );
}
