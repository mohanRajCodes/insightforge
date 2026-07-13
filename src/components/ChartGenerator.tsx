import { useState } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { useAppStore } from '../store/useAppStore';
import { generateChartData, getChartTitle } from '../utils/chartUtils';

const COLORS = ['#8b5cf6', '#6366f1', '#3b82f6', '#06b6d4', '#14b8a6', '#10b981', '#f59e0b', '#f97316', '#ef4444', '#ec4899'];

export default function ChartGenerator() {
    const { dataset, setActiveTab } = useAppStore();
    const [selectedColumn, setSelectedColumn] = useState('');
    const [chartData, setChartData] = useState<{ data: { name: string; value: number }[]; type: 'histogram' | 'bar' } | null>(null);
    const [error, setError] = useState('');

    const handleGenerate = () => {
        if (!dataset) return;
        if (!selectedColumn.trim()) {
            setError('Please enter a column name.');
            return;
        }
        if (!dataset.headers.includes(selectedColumn.trim())) {
            setError(`Column '${selectedColumn}' not found. Available columns: ${dataset.headers.join(', ')}`);
            return;
        }

        setError('');
        const result = generateChartData(dataset, selectedColumn.trim());
        setChartData(result);
    };

    if (!dataset) {
        return (
            <div className="max-w-2xl mx-auto">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-8 shadow-sm text-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-700 mb-2">No Data Available</h3>
                    <p className="text-sm text-slate-500">Upload a file first to generate charts.</p>
                    <button
                        onClick={() => setActiveTab('upload')}
                        className="mt-4 px-6 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-all"
                    >
                        Go to Upload
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Chart Controls */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">Chart Generator</h2>
                        <p className="text-sm text-slate-500">Select a column to visualize</p>
                    </div>
                </div>

                <div className="flex gap-3">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Column Name</label>
                        <input
                            type="text"
                            value={selectedColumn}
                            onChange={(e) => setSelectedColumn(e.target.value)}
                            placeholder={`Available: ${dataset.headers.slice(0, 4).join(', ')}...`}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-400 transition-all"
                            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                        />
                    </div>
                    <div className="flex items-end">
                        <button
                            onClick={handleGenerate}
                            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-medium rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg shadow-emerald-500/25"
                        >
                            Generate Chart
                        </button>
                    </div>
                </div>

                {/* Quick select buttons */}
                <div className="mt-3 flex flex-wrap gap-2">
                    {dataset.headers.slice(0, 8).map((h) => (
                        <button
                            key={h}
                            onClick={() => setSelectedColumn(h)}
                            className={`px-3 py-1 text-xs rounded-full border transition-all ${selectedColumn === h
                                ? 'bg-violet-600 text-white border-violet-600'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-violet-300 hover:text-violet-600'
                                }`}
                        >
                            {h}
                        </button>
                    ))}
                </div>

                {error && (
                    <div className="mt-3 p-3 bg-red-50 text-red-700 text-sm rounded-xl border border-red-200">
                        {error}
                    </div>
                )}
            </div>

            {/* Chart Display */}
            {chartData && (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">
                        {getChartTitle(chartData.type, selectedColumn)}
                    </h3>

                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            {chartData.type === 'histogram' ? (
                                <AreaChart data={chartData.data}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis
                                        dataKey="name"
                                        tick={{ fontSize: 12 }}
                                        stroke="#94a3b8"
                                        angle={-45}
                                        textAnchor="end"
                                        height={80}
                                    />
                                    <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'white',
                                            border: '1px solid #e2e8f0',
                                            borderRadius: '12px',
                                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#8b5cf6"
                                        strokeWidth={2}
                                        fill="url(#colorValue)"
                                        name="Frequency"
                                    />
                                </AreaChart>
                            ) : (
                                <BarChart data={chartData.data}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis
                                        dataKey="name"
                                        tick={{ fontSize: 11 }}
                                        stroke="#94a3b8"
                                        angle={-45}
                                        textAnchor="end"
                                        height={80}
                                    />
                                    <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'white',
                                            border: '1px solid #e2e8f0',
                                            borderRadius: '12px',
                                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                                        }}
                                    />
                                    <Bar dataKey="value" name="Count" radius={[6, 6, 0, 0]}>
                                        {chartData.data.map((_, index) => (
                                            <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Bar>
                                    {chartData.data.length <= 10 && (
                                        <Legend />
                                    )}
                                </BarChart>
                            )}
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                        <div className="p-3 bg-slate-50 rounded-xl">
                            <p className="text-xs text-slate-500">Data Points</p>
                            <p className="text-lg font-bold text-slate-800">{chartData.data.reduce((a, b) => a + b.value, 0)}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-xl">
                            <p className="text-xs text-slate-500">Categories</p>
                            <p className="text-lg font-bold text-slate-800">{chartData.data.length}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-xl">
                            <p className="text-xs text-slate-500">Chart Type</p>
                            <p className="text-lg font-bold text-slate-800 capitalize">{chartData.type}</p>
                        </div>
                    </div>
                </div>
            )}

            <button
                onClick={() => setActiveTab('insights')}
                className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-medium rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg shadow-emerald-500/25"
            >
                Next: Generate Business Insights →
            </button>
        </div>
    );
}
