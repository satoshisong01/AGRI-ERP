export default function InventoryTab({
  inventoryList,
}: {
  inventoryList: any[];
}) {
  return (
    <div className="fade-in space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium">
            총 재고 자산 가치
          </div>
          <div className="text-2xl font-bold mt-2">₩ 1,240,000,000</div>
          <div className="mt-2 text-sm text-green-600">
            안전 재고 수준 유지 중
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-red-200 bg-red-50">
          <div className="text-red-600 text-sm font-bold flex items-center">
            <i className="fas fa-exclamation-circle mr-2"></i>폐기 위험 (7일 내)
          </div>
          <div className="text-2xl font-bold mt-2 text-red-700">1,200 kg</div>
          <div className="mt-2 text-xs text-red-500">
            감귤 (LOT #992) 외 2건
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium">창고 적재율</div>
          <div className="text-2xl font-bold mt-2">85.4 %</div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-green-600 h-2 rounded-full"
              style={{ width: '85%' }}
            ></div>
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">
            <i className="fas fa-list-ol mr-2 text-green-700"></i>AI 기반 재고
            우선 출고 추천 (FEFO)
          </h3>
          <button className="bg-gray-800 text-white px-3 py-1 rounded text-xs hover:bg-gray-700">
            엑셀 다운로드
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700">
              <tr>
                <th className="px-6 py-3">우선순위</th>
                <th className="px-6 py-3">품목명</th>
                <th className="px-6 py-3">LOT 번호</th>
                <th className="px-6 py-3">재고량</th>
                <th className="px-6 py-3">유통기한</th>
                <th className="px-6 py-3">AI 상태 분석</th>
                <th className="px-6 py-3">조치</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {inventoryList &&
                inventoryList.map((item, index) => (
                  <tr
                    key={item.id}
                    className={item.risk_level === '긴급' ? 'bg-red-50' : ''}
                  >
                    <td
                      className={`px-6 py-4 font-bold ${
                        item.risk_level === '긴급'
                          ? 'text-red-600'
                          : item.risk_level === '주의'
                          ? 'text-yellow-600'
                          : 'text-green-600'
                      }`}
                    >
                      {index + 1}순위 ({item.risk_level})
                    </td>
                    <td className="px-6 py-4">{item.item_name}</td>
                    <td className="px-6 py-4 text-xs font-mono">
                      {item.lot_number}
                    </td>
                    <td className="px-6 py-4">
                      {item.quantity} {item.unit}
                    </td>
                    <td
                      className={`px-6 py-4 font-bold ${
                        item.risk_level === '긴급' ? 'text-red-600' : ''
                      }`}
                    >
                      {new Date(item.expiry_date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-xs">{item.ai_analysis}</td>
                    <td className="px-6 py-4">
                      <button
                        className={`${
                          item.risk_level === '긴급'
                            ? 'bg-red-600 hover:bg-red-700'
                            : 'bg-blue-600 hover:bg-blue-700'
                        } text-white px-2 py-1 rounded text-xs`}
                      >
                        {item.action_required}
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
