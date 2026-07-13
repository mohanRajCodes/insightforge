import { useAppStore } from '../store/useAppStore';

const dtypeColor: Record<string, string> = {
    number: 'bg-blue-100 text-blue-700',
    string: 'bg-emerald-100 text-emerald-700',
    boolean: 'bg-amber-100 text-amber-700',
    date: 'bg-purple-100 text-purple-700',
    unknown: 'bg-slate-100 text-slate-600',
};

export default function DataSummary() {
    const { dataSummary, dataset, setActiveTab } = useAppStore();

    if (!dataSummary || !dataset) {
        return (
            <div className="max-w-2xl mx-auto">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-8 shadow-sm text-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-700 mb-2">No Data Available</h3>
                    <p className="text-sm text-slate-500">Please upload a file first to generate a data summary.</p>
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
            {/* Overview Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 p-4 shadow-sm">
                    <p className="text-xs text-slate-500 font-medium">Total Rows</p>
                    <p className="text-2xl font-bold text-slate-800 mt-1">{dataSummary.totalRows.toLocaleString()}</p>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 p-4 shadow-sm">
                    <p className="text-xs text-slate-500 font-medium">Total Columns</p>
                    <p className="text-2xl font-bold text-slate-800 mt-1">{dataSummary.totalColumns}</p>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 p-4 shadow-sm">
                    <p className="text-xs text-slate-500 font-medium">Numeric Columns</p>
                    <p className="text-2xl font-bold text-blue-600 mt-1">
                        {dataSummary.columns.filter((c) => c.dtype === 'number').length}
                    </p>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 p-4 shadow-sm">
                    <p className="text-xs text-slate-500 font-medium">Text Columns</p>
                    <p className="text-2xl font-bold text-emerald-600 mt-1">
                        {dataSummary.columns.filter((c) => c.dtype === 'string').length}
                    </p>
                </div>
            </div>

            {/* Column Details */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Column Information</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-slate-200">
                                <th className="text-left py-3 px-3 text-xs font-semibold text-slate-500">Column Name</th>
                                <th className="text-left py-3 px-3 text-xs font-semibold text-slate-500">Type</th>
                                <th className="text-right py-3 px-3 text-xs font-semibold text-slate-500">Unique</th>
                                <th className="text-right py-3 px-3 text-xs font-semibold text-slate-500">Missing</th>
                                <th className="text-left py-3 px-3 text-xs font-semibold text-slate-500">Sample Values</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dataSummary.columns.map((col) => (
                                <tr key={col.name} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                    <td className="py-3 px-3 font-medium text-slate-700">{col.name}</td>
                                    <td className="py-3 px-3">
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${dtypeColor[col.dtype]}`}>
                                            {col.dtype}
                                        </span>
                                    </td>
                                    <td className="py-3 px-3 text-right text-slate-600">{col.uniqueCount}</td>
                                    <td className="py-3 px-3 text-right">
                                        <span className={col.nullCount > 0 ? 'text-amber-600 font-medium' : 'text-slate-400'}>
                                            {col.nullCount}
                                        </span>
                                    </td>
                                    <td className="py-3 px-3 text-slate-500 text-xs">
                                        {col.sampleValues.slice(0, 3).map(String).join(', ')}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Missing Values */}
            {Object.keys(dataSummary.missingValues).length > 0 && (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Missing Values</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {Object.entries(dataSummary.missingValues).map(([col, count]) => (
                            <div key={col} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg border border-amber-100">
                                <span className="text-sm font-medium text-slate-700">{col}</span>
                                <span className="text-sm font-bold text-amber-600">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Numerical Summary */}
            {Object.keys(dataSummary.numericalSummary).length > 0 && (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Numerical Summary</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-slate-200">
                                    <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500">Column</th>
                                    <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500">Count</th>
                                    <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500">Mean</th>
                                    <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500">Std</th>
                                    <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500">Min</th>
                                    <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500">25%</th>
                                    <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500">Median</th>
                                    <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500">75%</th>
                                    <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500">Max</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Object.entries(dataSummary.numericalSummary).map(([col, stats]) => (
                                    <tr key={col} className="border-b border-slate-100 hover:bg-slate-50">
                                        <td className="py-2 px-3 font-medium text-slate-700">{col}</td>
                                        <td className="py-2 px-3 text-right text-slate-600">{stats.count}</td>
                                        <td className="py-2 px-3 text-right text-slate-600">{stats.mean}</td>
                                        <td className="py-2 px-3 text-right text-slate-600">{stats.std}</td>
                                        <td className="py-2 px-3 text-right text-slate-600">{stats.min}</td>
                                        <td className="py-2 px-3 text-right text-slate-600">{stats.q25}</td>
                                        <td className="py-2 px-3 text-right text-slate-600">{stats.median}</td>
                                        <td className="py-2 px-3 text-right text-slate-600">{stats.q75}</td>
                                        <td className="py-2 px-3 text-right text-slate-600">{stats.max}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <button
                onClick={() => setActiveTab('ai-chat')}
                className="w-full py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-medium rounded-xl hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg shadow-violet-500/25"
            >
                Next: Ask AI Questions →
            </button>
        </div>
    );
}
