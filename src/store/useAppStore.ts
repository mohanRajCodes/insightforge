import { create } from 'zustand';
import type { DataSet, DataSummary, AppTab, ChatMessage } from '../types';

interface AppState {
    // Navigation
    activeTab: AppTab;
    setActiveTab: (tab: AppTab) => void;

    // API Key
    apiKey: string;
    setApiKey: (key: string) => void;
    isApiKeyValid: boolean;
    setIsApiKeyValid: (valid: boolean) => void;

    // Data
    dataset: DataSet | null;
    setDataset: (data: DataSet | null) => void;
    dataSummary: DataSummary | null;
    setDataSummary: (summary: DataSummary | null) => void;

    // Chat
    chatMessages: ChatMessage[];
    addChatMessage: (msg: ChatMessage) => void;
    clearChat: () => void;
    isAiLoading: boolean;
    setIsAiLoading: (loading: boolean) => void;

    // Insights
    isGeneratingInsights: boolean;
    setIsGeneratingInsights: (loading: boolean) => void;
    businessInsights: string;
    setBusinessInsights: (insights: string) => void;

    // Chart
    selectedChartColumn: string;
    setSelectedChartColumn: (col: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
    // Navigation
    activeTab: 'api-key',
    setActiveTab: (tab) => set({ activeTab: tab }),

    // API Key
    apiKey: '',
    setApiKey: (key) => set({ apiKey: key }),
    isApiKeyValid: false,
    setIsApiKeyValid: (valid) => set({ isApiKeyValid: valid }),

    // Data
    dataset: null,
    setDataset: (data) => set({ dataset: data }),
    dataSummary: null,
    setDataSummary: (summary) => set({ dataSummary: summary }),

    // Chat
    chatMessages: [],
    addChatMessage: (msg) => set((state) => ({ chatMessages: [...state.chatMessages, msg] })),
    clearChat: () => set({ chatMessages: [] }),
    isAiLoading: false,
    setIsAiLoading: (loading) => set({ isAiLoading: loading }),

    // Insights
    isGeneratingInsights: false,
    setIsGeneratingInsights: (loading) => set({ isGeneratingInsights: loading }),
    businessInsights: '',
    setBusinessInsights: (insights) => set({ businessInsights: insights }),

    // Chart
    selectedChartColumn: '',
    setSelectedChartColumn: (col) => set({ selectedChartColumn: col }),
}));
