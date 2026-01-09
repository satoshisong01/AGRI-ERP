'use client';

import { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardTab from './components/DashboardTab';
import IntakeTab from './components/IntakeTab';
import ProductionTab from './components/ProductionTab';
import InventoryTab from './components/InventoryTab';
import SalesTab from './components/SalesTab';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/agri');
      const json = await res.json();
      setData(json);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const getTitle = () => {
    const titles: { [key: string]: string } = {
      dashboard: '통합 경영 정보 시스템',
      intake: '원물 입고 및 품질 관리 (QC)',
      production: '생산 계획 및 공정 최적화',
      inventory: '스마트 재고 관리 및 출고 추천',
      sales: '판매 분석 및 AI 수요 예측',
    };
    return titles[activeTab] || '';
  };

  if (loading || !data) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-bold">AI 데이터 분석 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 text-gray-800 font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <Header title={getTitle()} />
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth pb-24 md:pb-6">
          {activeTab === 'dashboard' && <DashboardTab data={data} />}
          {activeTab === 'intake' && (
            <IntakeTab intakeList={data.intakeList} refreshData={fetchData} />
          )}
          {activeTab === 'production' && (
            <ProductionTab productionList={data.productionList} />
          )}
          {activeTab === 'inventory' && (
            <InventoryTab inventoryList={data.inventoryList} />
          )}
          {activeTab === 'sales' && <SalesTab charts={data.charts} />}
        </div>
      </main>
      {/* 모바일 하단 네비게이션은 필요시 Sidebar 컴포넌트 내부나 별도 컴포넌트로 분리 가능 */}
    </div>
  );
}
