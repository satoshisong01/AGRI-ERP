export default function Sidebar({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (id: string) => void;
}) {
  const menuItems = [
    { id: 'dashboard', label: '대시보드', icon: 'fa-chart-line' },
    { id: 'intake', label: '원물 입고/QC', icon: 'fa-apple-alt' },
    { id: 'production', label: '생산 계획', icon: 'fa-industry' },
    { id: 'inventory', label: '재고/창고', icon: 'fa-boxes' },
    { id: 'sales', label: '판매/수요 예측', icon: 'fa-wallet' },
  ];

  return (
    <aside className="hidden md:flex w-64 bg-green-900 text-white flex-col flex-shrink-0">
      <div className="p-6 text-2xl font-bold flex items-center">
        <i className="fas fa-leaf mr-3 text-green-400"></i>Agri-AI ERP
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-all text-left group
              ${
                activeTab === item.id
                  ? 'bg-green-700 text-white shadow-lg'
                  : 'text-green-100 hover:bg-green-800'
              }`}
          >
            <i
              className={`fas ${item.icon} w-6 text-center mr-2 ${
                activeTab === item.id ? 'text-white' : 'text-green-300'
              }`}
            ></i>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 bg-green-950 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-green-400 font-bold">AI Engine Online</span>
        </div>
        <div className="mt-2 text-gray-400 text-xs">v2.4.0 (Stable)</div>
      </div>
    </aside>
  );
}
