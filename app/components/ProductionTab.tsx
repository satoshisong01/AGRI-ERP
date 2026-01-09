export default function ProductionTab({
  productionList,
}: {
  productionList: any[];
}) {
  return (
    <div className="fade-in space-y-6">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-lg flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="text-xl font-bold flex items-center">
            <i className="fas fa-robot mr-2"></i>AI 최적 생산 스케줄 제안
          </h3>
          <p className="text-indigo-100 mt-1 text-sm">
            현재 입고된 고당도 원물(14 Brix↑)을 우선 처리하도록 라인 B의 속도를
            15% 높였습니다.
          </p>
        </div>
        <button
          onClick={() => alert('✅ AI 최적화 스케줄 적용됨')}
          className="bg-white text-indigo-700 px-4 py-2 rounded-lg font-bold shadow hover:bg-gray-100 text-sm"
        >
          제안 적용하기
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-6 text-gray-800">
            라인별 작업 지시 현황
          </h3>
          <div className="space-y-6">
            {productionList &&
              productionList.map((line: any) => (
                <div key={line.id} className="relative">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-bold text-gray-700">
                      <i className="fas fa-industry text-gray-400 mr-2"></i>
                      {line.line_name} ({line.process_name})
                    </span>
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded ${
                        line.status === 'bottleneck'
                          ? 'bg-red-100 text-red-600 animate-pulse'
                          : line.status === 'optimized'
                          ? 'bg-blue-100 text-blue-600'
                          : 'bg-green-100 text-green-600'
                      }`}
                    >
                      {line.status === 'bottleneck'
                        ? '⚠ 병목 발생'
                        : line.status === 'optimized'
                        ? '✨ AI 최적화'
                        : '가동중'}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-4 relative overflow-hidden">
                    <div
                      className={`h-4 rounded-full transition-all duration-1000 ${
                        line.status === 'bottleneck'
                          ? 'bg-red-500'
                          : line.status === 'optimized'
                          ? 'bg-blue-500'
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${line.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-400">
                      {line.progress}% 진행됨
                    </span>
                    {line.est_end_time && (
                      <span className="text-xs text-gray-500">
                        예상 종료: {line.est_end_time}
                      </span>
                    )}
                  </div>
                  {line.ai_message && (
                    <div
                      className={`mt-2 text-xs p-2 rounded flex items-center ${
                        line.status === 'bottleneck'
                          ? 'bg-red-50 text-red-600'
                          : 'bg-blue-50 text-blue-600'
                      }`}
                    >
                      <i className="fas fa-comment-alt mr-2"></i>AI Note:{' '}
                      {line.ai_message}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4 text-gray-800">
            생산 예측 리포트
          </h3>
          <div className="space-y-4">
            <div className="bg-red-50 p-4 rounded-lg border border-red-100">
              <div className="text-xs text-red-500 font-bold mb-1">
                <i className="fas fa-exclamation-circle mr-1"></i>병목 경고
              </div>
              <p className="text-sm font-medium text-gray-700">
                Line C (포장) 인력 부족으로 17:00 이후 출하 지연 가능성{' '}
                <span className="text-red-600 font-bold">85%</span>.
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <div className="text-xs text-blue-500 font-bold mb-1">
                <i className="fas fa-chart-line mr-1"></i>수율 예측
              </div>
              <p className="text-sm font-medium text-gray-700">
                현재 원물 수분(82%) 고려 시, 건조 시간{' '}
                <span className="text-blue-600 font-bold">10분 단축</span> 가능.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
