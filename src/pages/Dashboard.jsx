import React, { useState, useMemo } from 'react';
import SummaryCard from '../components/SummaryCard';
import ControlPanel from '../components/ControlPanel';
import SalesChart from '../components/SalesChart';
import { salesData } from '../data/mockData';

const Dashboard = () => {
  const [activeChart, setActiveChart] = useState('Bar Chart');
  const [threshold, setThreshold] = useState(0);

  const filteredData = useMemo(() => {
    const threshVal = Number(threshold) || 0;
    return salesData.map((item) => ({
      name: item.name,
      sales2022: item.sales2022 >= threshVal ? item.sales2022 : 0,
      sales2023: item.sales2023 >= threshVal ? item.sales2023 : 0,
      sales2024: item.sales2024 >= threshVal ? item.sales2024 : 0,
    }));
  }, [threshold]);

  const totals = useMemo(() => {
    let t22 = 0, t23 = 0, t24 = 0;
    filteredData.forEach((d) => {
      t22 += d.sales2022;
      t23 += d.sales2023;
      t24 += d.sales2024;
    });
    return {
      sales2022: t22,
      sales2023: t23,
      sales2024: t24,
      grandTotal: t22 + t23 + t24,
    };
  }, [filteredData]);

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8 font-sans text-gray-800">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sales Dashboard</h1>
        <p className="text-gray-600">
          Comprehensive sales analytics for 2022, 2023, and 2024
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <SummaryCard title="2022 Total" value={formatCurrency(totals.sales2022)} subtitle="12 records" />
        <SummaryCard title="2023 Total" value={formatCurrency(totals.sales2023)} subtitle="12 records" />
        <SummaryCard title="2024 Total" value={formatCurrency(totals.sales2024)} subtitle="12 records" />
        <SummaryCard title="Grand Total" value={formatCurrency(totals.grandTotal)} subtitle="All filtered data" isTotal={true} />
      </section>

      <ControlPanel
        activeChart={activeChart}
        setActiveChart={setActiveChart}
        threshold={threshold}
        setThreshold={setThreshold}
      />


      <SalesChart 
        data={filteredData} 
        chartType={activeChart} 
      />

      <footer className="text-center text-gray-500 text-xs space-y-2 mb-4">
        <p>Data source: Mock sales data inspired by Kaggle datasets</p>
        <p>Showing 36 sales records above</p>
      </footer>
    </div>
  );
};

export default Dashboard;