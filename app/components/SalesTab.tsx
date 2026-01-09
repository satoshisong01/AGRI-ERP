import { Bar } from 'react-chartjs-2';
// ChartData import 삭제 (불필요한 타입 충돌 방지)

export default function SalesTab({ charts }: { charts: any }) {
  // 🌟 핵심 수정: 타입을 'any'로 지정해서 "선+막대" 혼합을 허용하게 함
  const chartData: any = {
    labels: charts.salesLabels,
    datasets: [
      {
        type: 'line' as const,
        label: '올해 AI 예측',
        data: charts.salesPredicted,
        borderColor: 'rgb(147, 51, 234)',
        borderWidth: 2,
        tension: 0.4,
        order: 0, // 선이 막대 위에 오도록 순서 지정
      },
      {
        type: 'bar' as const,
        label: '작년 판매량',
        data: charts.salesActual,
        backgroundColor: 'rgba(209, 213, 219, 0.5)',
        order: 1,
      },
    ],
  };

  return (
    <div className="fade-in space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4">
            <i className="fas fa-chart-area mr-2 text-purple-600"></i>AI 수요
            예측 및 판매 추이
          </h3>
          <div className="h-64">
            <Bar data={chartData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold mb-3">AI Market Insight</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <i className="fas fa-temperature-low text-blue-500 mt-1 mr-2"></i>
                <div>
                  <span className="font-bold">날씨 영향 분석</span>
                  <p className="text-gray-500 mt-1">
                    다음 주 기온 급강하(-10°C)로{' '}
                    <span className="text-blue-600 font-bold">
                      '배도라지즙' 수요 25% 상승
                    </span>{' '}
                    예측.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <i className="fas fa-calendar-check text-green-500 mt-1 mr-2"></i>
                <div>
                  <span className="font-bold">설 명절 시즌</span>
                  <p className="text-gray-500 mt-1">
                    선물세트 주문이{' '}
                    <span className="font-bold">1월 15일부터 폭증</span> 예정.
                  </p>
                </div>
              </li>
            </ul>
            <button className="w-full mt-4 bg-purple-600 text-white py-2 rounded shadow hover:bg-purple-700 font-bold text-sm">
              생산량 자동 보정 승인
            </button>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold mb-3">Top 3 급상승 품목</h3>
            <div className="space-y-3">
              <div className="flex justify-between border-b pb-2">
                <span>1. 사과즙 (파우치)</span>
                <span className="text-red-500 font-bold">▲ 15%</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>2. 건조 고구마</span>
                <span className="text-red-500 font-bold">▲ 8%</span>
              </div>
              <div className="flex justify-between">
                <span>3. 한라봉 선물세트</span>
                <span className="text-gray-500 font-bold">-</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
