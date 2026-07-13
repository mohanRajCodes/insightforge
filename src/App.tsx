import { useAppStore } from './store/useAppStore';
import ApiKeySetup from './components/ApiKeySetup';
import FileUpload from './components/FileUpload';
import DataSummary from './components/DataSummary';
import AiChat from './components/AiChat';
import ChartGenerator from './components/ChartGenerator';
import BusinessInsights from './components/BusinessInsights';
import type { AppTab } from './types';

const tabs: { id: AppTab; label: string; icon: JSX.Element; step: number }[] = [
    {
        id: 'api-key',
        label: 'API Key',
        step: 1,
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
        ),
    },
    {
        id: 'upload',
        label: 'Upload Data',
        step: 2,
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
        ),
    },
    {
        id: 'summary',
        label: 'Data Summary',
        step: 3,
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375" />
            </svg>
        ),
    },
    {
        id: 'ai-chat',
        label: 'Ask AI',
        step: 4,
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
            </svg>
        ),
    },
    {
        id: 'charts',
        label: 'Charts',
        step: 5,
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
        ),
    },
    {
        id: 'insights',
        label: 'Insights',
        step: 6,
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
        ),
    },
];

function TabContent({ tab }: { tab: AppTab }) {
    switch (tab) {
        case 'api-key':
            return <ApiKeySetup />;
        case 'upload':
            return <FileUpload />;
        case 'summary':
            return <DataSummary />;
        case 'ai-chat':
            return <AiChat />;
        case 'charts':
            return <ChartGenerator />;
        case 'insights':
            return <BusinessInsights />;
        default:
            return <ApiKeySetup />;
    }
}

export default function App() {
    const { activeTab, setActiveTab, isApiKeyValid, dataset } = useAppStore();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-purple-50/20">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/80">
                <div className="max-w-6xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/25">
                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-slate-800">InsightForge</h1>
                                <p className="text-xs text-slate-500">AI Business Intelligence Assistant</p>
                            </div>
                        </div>

                        {/* Status indicators */}
                        <div className="flex items-center gap-3">
                            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${isApiKeyValid ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                                }`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${isApiKeyValid ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                                API {isApiKeyValid ? 'Connected' : 'Not Set'}
                            </div>
                            {dataset && (
                                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                    {dataset.totalRows.toLocaleString()} rows loaded
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Navigation Tabs */}
            <nav className="sticky top-[72px] z-40 bg-white/60 backdrop-blur-xl border-b border-slate-200/50">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex overflow-x-auto scrollbar-hide -mb-px">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${activeTab === tab.id
                                    ? 'border-violet-600 text-violet-700'
                                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                                    }`}
                            >
                                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${activeTab === tab.id
                                    ? 'bg-violet-100 text-violet-700'
                                    : 'bg-slate-100 text-slate-500'
                                    }`}>
                                    {tab.step}
                                </span>
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto px-4 py-8">
                <TabContent tab={activeTab} />
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200/50 bg-white/40 backdrop-blur-sm mt-12">
                <div className="max-w-6xl mx-auto px-4 py-6 text-center">
                    <p className="text-sm text-slate-500">
                        InsightForge — Course-end Project 1: Enabling AI-Powered Business Intelligence for Organizations
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                        Built with React, TypeScript, LangChain RAG, OpenAI LLM, and Recharts
                    </p>
                </div>
            </footer>
        </div>
    );
}
