import { useState } from 'react';

export default function IntakeTab({
  intakeList,
  refreshData,
}: {
  intakeList: any[];
  refreshData: () => void;
}) {
  const [inputValues, setInputValues] = useState({
    supplier: '청송 농협 A',
    item_name: '부사 사과',
    weight: 500,
    brix: 0,
    acidity: 0,
    moisture: 0,
  });

  const simulateIoT = () => {
    setInputValues((prev) => ({
      ...prev,
      brix: parseFloat((10 + Math.random() * 6).toFixed(1)),
      acidity: parseFloat((0.2 + Math.random() * 0.3).toFixed(2)),
      moisture: parseFloat((75 + Math.random() * 10).toFixed(1)),
    }));
  };

  const handleRegister = async () => {
    if (inputValues.brix === 0)
      return alert('IoT 센서 데이터가 없습니다. 스캔 버튼을 눌러주세요.');
    try {
      await fetch('/api/agri', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inputValues),
      });
      alert('✅ AI 등급 판정 및 입고 완료!');
      refreshData();
      setInputValues((prev) => ({ ...prev, brix: 0, acidity: 0, moisture: 0 }));
    } catch (err) {
      alert('등록 실패');
    }
  };

  return (
    <div className="fade-in space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4 text-green-800 flex items-center">
            <i className="fas fa-plus-circle mr-2"></i>신규 원물 입고 등록
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                공급 업체
              </label>
              <select
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={inputValues.supplier}
                onChange={(e) =>
                  setInputValues({ ...inputValues, supplier: e.target.value })
                }
              >
                <option>청송 농협 A</option>
                <option>나주 배 작목반</option>
                <option>제주 감귤 유통</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                품목 / 중량(kg)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  value={inputValues.item_name}
                  onChange={(e) =>
                    setInputValues({
                      ...inputValues,
                      item_name: e.target.value,
                    })
                  }
                />
                <input
                  type="number"
                  className="mt-1 block w-1/3 border border-gray-300 rounded-md p-2 text-right"
                  value={inputValues.weight}
                  onChange={(e) =>
                    setInputValues({
                      ...inputValues,
                      weight: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <p className="text-xs font-bold text-gray-500">
                  IoT 센서 데이터
                </p>
                <button
                  onClick={simulateIoT}
                  className="text-[10px] bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded"
                >
                  <i className="fas fa-sync-alt mr-1"></i>스캔 시뮬레이션
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white p-2 rounded border">
                  <div className="text-xs text-gray-400">당도(Brix)</div>
                  <div className="font-bold text-blue-600 text-lg">
                    {inputValues.brix || '-'}
                  </div>
                </div>
                <div className="bg-white p-2 rounded border">
                  <div className="text-xs text-gray-400">산도(%)</div>
                  <div className="font-bold text-gray-600 text-lg">
                    {inputValues.acidity || '-'}
                  </div>
                </div>
                <div className="bg-white p-2 rounded border">
                  <div className="text-xs text-gray-400">수분(%)</div>
                  <div className="font-bold text-gray-600 text-lg">
                    {inputValues.moisture || '-'}
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={handleRegister}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-bold shadow-md"
            >
              <i className="fas fa-microchip mr-2"></i>AI 품질 판정 및 입고
            </button>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800">금일 입고 현황</h3>
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-bold">
              Live Data
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b">
                <tr>
                  <th className="py-3 px-2">시간</th>
                  <th className="py-3 px-2">품목</th>
                  <th className="py-3 px-2">공급처</th>
                  <th className="py-3 px-2 text-right">당도</th>
                  <th className="py-3 px-2 text-center">AI 등급</th>
                  <th className="py-3 px-2">추천 공정</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {intakeList &&
                  intakeList.map((item: any) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="py-3 px-2 text-gray-500">
                        {new Date(item.recorded_at).toLocaleTimeString(
                          'ko-KR',
                          { hour: '2-digit', minute: '2-digit' }
                        )}
                      </td>
                      <td className="py-3 px-2 font-bold">{item.item_name}</td>
                      <td className="py-3 px-2 text-gray-600">
                        {item.supplier}
                      </td>
                      <td className="py-3 px-2 text-right font-mono">
                        {item.brix}
                      </td>
                      <td className="py-3 px-2 text-center">
                        <span
                          className={`px-2 py-1 rounded text-xs font-bold ${
                            item.ai_grade.includes('특등급')
                              ? 'bg-purple-100 text-purple-700'
                              : item.ai_grade.includes('미달')
                              ? 'bg-red-100 text-red-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {item.ai_grade}
                        </span>
                      </td>
                      <td
                        className={`py-3 px-2 font-medium ${
                          item.action_recommend.includes('반품')
                            ? 'text-red-500'
                            : 'text-blue-600'
                        }`}
                      >
                        {item.action_recommend}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
