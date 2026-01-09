import { Line } from 'react-chartjs-2';

export default function DashboardTab({ data }: { data: any }) {
  const qualityChartData = {
    labels: data.charts.qualityLabels,
    datasets: [
      {
        label: '입고 당도 (Brix)',
        data: data.charts.qualityValues,
        borderColor: 'rgb(22, 163, 74)',
        backgroundColor: 'rgba(22, 163, 74, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  return (
    <div className="space-y-6 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-blue-500">
          <div className="text-gray-500 text-xs font-bold uppercase tracking-wide">
            금일 입고 평균 당도
          </div>
          <div className="text-2xl font-bold mt-1 text-gray-800">
            {data.cards.avgBrix}{' '}
            <span className="text-sm text-gray-400">Brix</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-red-500">
          <div className="text-gray-500 text-xs font-bold uppercase tracking-wide">
            폐기 위험 재고
          </div>
          <div className="text-2xl font-bold mt-1 text-gray-800">
            {data.cards.riskCount}{' '}
            <span className="text-sm text-gray-400">건</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-green-500">
          <div className="text-gray-500 text-xs font-bold uppercase tracking-wide">
            공정 가동률
          </div>
          <div className="text-2xl font-bold mt-1 text-gray-800">
            {data.cards.operationRate}{' '}
            <span className="text-sm text-gray-400">%</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-yellow-500">
          <div className="text-gray-500 text-xs font-bold uppercase tracking-wide">
            AI 예측 주문량 (1월)
          </div>
          <div className="text-2xl font-bold mt-1 text-gray-800">
            {data.cards.currentMonthSales.toLocaleString()}{' '}
            <span className="text-sm text-gray-400">Box</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm lg:col-span-2 border border-gray-100">
          <h3 className="text-lg font-bold mb-4 text-gray-800">
            최근 입고 원물 당도 (Brix)
          </h3>
          <div className="h-64">
            <Line
              data={qualityChartData}
              options={{ maintainAspectRatio: false }}
            />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4 text-gray-800">
            AI 실시간 알림
          </h3>
          <div className="space-y-4">
            {data.logs.map((log: any) => (
              <div
                key={log.id}
                className={`flex items-start p-3 rounded-lg border ${
                  log.type === 'alert'
                    ? 'bg-red-50 border-red-100'
                    : 'bg-blue-50 border-blue-100'
                }`}
              >
                <i
                  className={`fas ${
                    log.type === 'alert'
                      ? 'fa-exclamation-triangle text-red-500'
                      : 'fa-info-circle text-blue-500'
                  } mt-1 mr-3 text-lg`}
                ></i>
                <div>
                  <p
                    className={`text-sm font-bold ${
                      log.type === 'alert' ? 'text-red-700' : 'text-blue-700'
                    }`}
                  >
                    {log.title}
                  </p>
                  <p
                    className={`text-xs mt-0.5 ${
                      log.type === 'alert' ? 'text-red-600' : 'text-blue-600'
                    }`}
                  >
                    {log.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
