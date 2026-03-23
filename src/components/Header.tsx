import logo from '../assets/logo.webp';

const NAV = ['Kampanyalar', 'Raporlar', 'Müşteriler', 'Ayarlar'];

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo + divider + title */}
          <div className="flex items-center gap-4">
            <img src={logo} alt="A-101" className="h-8 w-auto" />
            <div className="hidden sm:flex items-center gap-3">
              <div className="w-px h-5 bg-gray-200" />
              <span className="text-sm font-semibold text-gray-500 tracking-tight">
                Kampanya Yönetim Sistemi
              </span>
            </div>
          </div>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {NAV.map((item, i) => (
              <button
                key={item}
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
                  i === 0
                    ? 'text-[#00AECD] bg-[#00AECD]/8 font-semibold'
                    : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* User */}
          <div className="flex items-center gap-3">
            <div className="w-px h-5 bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2.5 cursor-pointer group">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                style={{ backgroundColor: '#00AECD' }}
              >
                Y
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-semibold text-gray-800 group-hover:text-gray-900 leading-none">Yönetici</div>
                <div className="text-xs text-gray-400 leading-none mt-0.5">Admin</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
