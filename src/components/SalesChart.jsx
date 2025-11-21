import React, { useMemo } from 'react';
import {
    BarChart,
    Bar,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b']; 

const SalesChart = ({ data, chartType }) => {

    const pieData = useMemo(() => {
        if (chartType !== 'Pie Chart') return [];

        const total2022 = data.reduce((acc, curr) => acc + curr.sales2022, 0);
        const total2023 = data.reduce((acc, curr) => acc + curr.sales2023, 0);
        const total2024 = data.reduce((acc, curr) => acc + curr.sales2024, 0);

        return [
            { name: '2022', value: total2022 },
            { name: '2023', value: total2023 },
            { name: '2024', value: total2024 },
        ];
    }, [data, chartType]);

    const renderPieLabel = ({ name, percent }) => {
        return `${name}: ${(percent * 100).toFixed(0)}%`;
    };

    return (
        <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Sales Visualization</h2>

            <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    {chartType === 'Bar Chart' && (
                        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={true} stroke="#e5e7eb" />
                            <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 15 }} tickLine={false} axisLine={false} dy={10} />
                            <YAxis tick={{ fill: '#6b7280', fontSize: 15 }} tickLine={false} axisLine={false} />
                            <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px' }} />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="square" />
                            <Bar dataKey="sales2022" name="2022" fill={COLORS[0]} radius={[2, 2, 0, 0]} barSize={20} />
                            <Bar dataKey="sales2023" name="2023" fill={COLORS[1]} radius={[2, 2, 0, 0]} barSize={20} />
                            <Bar dataKey="sales2024" name="2024" fill={COLORS[2]} radius={[2, 2, 0, 0]} barSize={20} />
                        </BarChart>
                    )}

                    {chartType === 'Line Chart' && (
                        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 15 }} tickLine={false} axisLine={false} dy={10} />
                            <YAxis tick={{ fill: '#6b7280', fontSize: 15 }} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={{ borderRadius: '8px' }} />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="circle" />
                            <Line
                                type="monotone"
                                dataKey="sales2022"
                                name="2022"
                                stroke={COLORS[0]}
                                strokeWidth={2}
                                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                                activeDot={{ r: 6 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="sales2023"
                                name="2023"
                                stroke={COLORS[1]}
                                strokeWidth={2}
                                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                                activeDot={{ r: 6 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="sales2024"
                                name="2024"
                                stroke={COLORS[2]}
                                strokeWidth={2}
                                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    )}

                    {chartType === 'Pie Chart' && (
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                labelLine={false} 
                                label={renderPieLabel} 
                                outerRadius={120}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ borderRadius: '8px' }} formatter={(value) => `$${value.toLocaleString()}`} />
                            <Legend
                                iconType="circle"
                                layout="horizontal"
                                verticalAlign="bottom"
                                wrapperStyle={{ paddingTop: '20px' }}
                            />
                        </PieChart>
                    )}
                </ResponsiveContainer>
            </div>
        </section>
    );
};

export default SalesChart;