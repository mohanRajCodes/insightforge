import { useAppStore } from '../store/useAppStore';
import { generateAutoInsights } from '../utils/openaiApi';

export default function BusinessInsights() {
    const {
        dataset, isGeneratingInsights, setIsGeneratingInsights,
        businessInsights, setBusinessInsights, setActiveTab
    } = useAppStore();

    const handleGenerate = async () => {
        if (!dataset) return;

        setIsGeneratingInsights(true);
        setBusinessInsights('');

        try {
            const sampleData = dataset.rows.slice(0, 50).map((row) =>
                dataset.headers.map((h) => `${h}: ${row[h]}`).join(' | ')
            ).join('\n');

            const insights = await generateAutoInsights(sampleData, dataset.headers, dataset.totalRows);
            setBusinessInsights(insights);
        } catch (err) {
            setBusinessInsights(`Error generating insights: ${err instanceof Error ? err.message : 'Unknown error'}`);
        } finally {
            setIsGeneratingInsights(false);
        }
    };

    if (!dataset) {
        return (
            <div className="max-w-2xl mx-auto">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-8 shadow-sm text-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-700 mb-2">No Data Available</h3>
                    <p className="text-sm text-slate-500">Upload a file first to generate business insights.</p>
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
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Business Insights</h2>
                        <p className="text-sm text-slate-500">Auto-generated AI analysis of your data</p>
                    </div>
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={isGeneratingInsights}
                    className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-medium rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-amber-500/25"
                >
                    {isGeneratingInsights ? (
                        <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Generating Insights...
                        </span>
                    ) : (
                        <span className="flex items-center justify-center gap-2">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                            </svg>
                            Generate Business Insights
                        </span>
                    )}
                </button>
            </div>

            {businessInsights && (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Generated Insights</h3>
                    <div
                        className="prose prose-sm max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap"
                        dangerouslySetInnerHTML={{
                            __html: businessInsights
                                .replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-800">$1</strong>')
                                .replace(/\n/g, '<br/>')
                        }}
                    />
                </div>
            )}
        </div>
    );
}
