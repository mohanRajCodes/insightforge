import { useState, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';
import { parseFile, generateDataSummary } from '../utils/dataProcessing';

export default function FileUpload() {
    const { dataset, setDataset, setDataSummary, setActiveTab, isApiKeyValid } = useAppStore();
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);
    const [dragOver, setDragOver] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);

    const handleFile = async (file: File) => {
        if (!isApiKeyValid) {
            setStatus('Please set your OpenAI API key first.');
            return;
        }

        setLoading(true);
        setStatus('Processing file...');

        try {
            const data = await parseFile(file);
            setDataset(data);

            const summary = generateDataSummary(data);
            setDataSummary(summary);

            setStatus(`File processed successfully! ${data.totalRows} rows, ${data.totalColumns} columns loaded.`);
        } catch (err) {
            setStatus(`Error: ${err instanceof Error ? err.message : 'Failed to process file'}`);
        } finally {
            setLoading(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Upload Business Data</h2>
                        <p className="text-sm text-slate-500">Supports CSV and Excel files</p>
                    </div>
                </div>

                {/* Drop zone */}
                <div
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    onClick={() => fileRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${dragOver
                        ? 'border-violet-400 bg-violet-50'
                        : 'border-slate-200 hover:border-violet-300 hover:bg-slate-50'
                        }`}
                >
                    <input
                        ref={fileRef}
                        type="file"
                        accept=".csv,.xlsx,.xls"
                        onChange={handleInputChange}
                        className="hidden"
                    />

                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625a1.875 1.875 0 00-1.875 1.875v17.25c0 1.036.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V11.25a9 9 0 00-9-9z" />
                        </svg>
                    </div>

                    <p className="text-slate-600 font-medium mb-1">
                        {loading ? 'Processing...' : 'Drop your file here or click to browse'}
                    </p>
                    <p className="text-sm text-slate-400">CSV, XLSX, or XLS files accepted</p>
                </div>

                {/* Status */}
                {status && (
                    <div
                        className={`mt-4 p-4 rounded-xl text-sm ${status.includes('success') || status.includes('Success')
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : status.includes('Processing')
                                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                : 'bg-red-50 text-red-700 border border-red-200'
                            }`}
                    >
                        {status}
                    </div>
                )}

                {/* Data Preview */}
                {dataset && (
                    <div className="mt-6">
                        <h3 className="text-sm font-semibold text-slate-700 mb-3">Data Preview (First 5 rows)</h3>
                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-slate-50">
                                        {dataset.headers.slice(0, 8).map((h) => (
                                            <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-slate-600 border-b border-slate-200">
                                                {h}
                                            </th>
                                        ))}
                                        {dataset.headers.length > 8 && (
                                            <th className="px-3 py-2 text-left text-xs font-semibold text-slate-400 border-b border-slate-200">
                                                +{dataset.headers.length - 8} more
                                            </th>
                                        )}
                                    </tr>
                                </thead>
                                <tbody>
                                    {dataset.rows.slice(0, 5).map((row, i) => (
                                        <tr key={i} className="hover:bg-slate-50">
                                            {dataset.headers.slice(0, 8).map((h) => (
                                                <td key={h} className="px-3 py-2 text-slate-600 border-b border-slate-100">
                                                    {String(row[h] ?? '-')}
                                                </td>
                                            ))}
                                            {dataset.headers.length > 8 && (
                                                <td className="px-3 py-2 text-slate-400 border-b border-slate-100">...</td>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <button
                            onClick={() => setActiveTab('summary')}
                            className="mt-6 w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg shadow-blue-500/25"
                        >
                            Next: View Data Summary →
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
