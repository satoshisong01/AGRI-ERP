export default function Header({ title }: { title: string }) {
  return (
    <header className="bg-white shadow-sm h-16 flex justify-between items-center px-6 z-10 flex-shrink-0">
      <h2 className="text-xl font-bold text-gray-700">{title}</h2>
      <div className="flex items-center space-x-4">
        <div className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-xs font-bold flex items-center border border-indigo-100">
          <i className="fas fa-brain mr-1.5 animate-pulse"></i>AI 분석모드
          가동중
        </div>
        <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden border border-gray-300">
          <img
            src="https://i.pravatar.cc/150?img=68"
            alt="User"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
