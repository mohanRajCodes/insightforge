# InsightForge - AI Business Intelligence Assistant

> **Course-end Project 1**: Enabling AI-Powered Business Intelligence for Organizations

## Project Status

- **Project Type**: React + TypeScript AI-Powered BI Assistant
- **Entry Point**: `src/main.tsx`
- **Build System**: Vite 7.x (Fast development and build)
- **Styling System**: Tailwind CSS 3.x

## Architecture

This is a modern React web application that replicates and enhances a Python/Gradio-based AI Business Intelligence assistant. It uses:

- **RAG (Retrieval-Augmented Generation)** for context-aware AI responses
- **OpenAI GPT-4o-mini** for LLM-powered insights and Q&A
- **Recharts** for interactive data visualizations
- **Zustand** for lightweight state management
- **PapaParse + SheetJS** for CSV/Excel file processing

## Core Features

1. **API Key Setup** - Secure OpenAI API key management with validation
2. **Data Upload** - CSV/Excel file upload with drag-and-drop support
3. **Data Summary** - Comprehensive dataset statistics (types, missing values, numerical stats)
4. **AI Q&A** - RAG-powered natural language queries over uploaded data
5. **Chart Generation** - Automatic histogram/bar chart creation for any column
6. **Business Insights** - One-click AI-generated business analysis and recommendations

## Directory Structure

```
src/
├── App.tsx                    # Main app with tab navigation
├── main.tsx                   # Entry point
├── index.css                  # Global styles + Tailwind
├── components/
│   ├── ApiKeySetup.tsx        # OpenAI API key config
│   ├── FileUpload.tsx         # File upload with preview
│   ├── DataSummary.tsx        # Dataset statistics
│   ├── AiChat.tsx             # RAG-powered chat interface
│   ├── ChartGenerator.tsx     # Interactive chart builder
│   └── BusinessInsights.tsx   # Auto-generated insights
├── store/
│   └── useAppStore.ts         # Zustand state management
├── types/
│   └── index.ts               # TypeScript interfaces
└── utils/
    ├── dataProcessing.ts      # File parsing + RAG context
    ├── openaiApi.ts           # OpenAI API integration
    └── chartUtils.ts          # Chart data generation
```

## Key Dependencies

| Package | Purpose |
|---------|---------|
| `react` | UI framework |
| `typescript` | Type safety |
| `zustand` | State management |
| `recharts` | Charts and visualizations |
| `openai` | AI/LLM integration |
| `papaparse` | CSV file parsing |
| `xlsx` | Excel file parsing |
| `tailwindcss` | Utility-first CSS |

## Build Commands

- `pnpm run dev` - Start development server
- `pnpm run build` - Production build
- `pnpm run preview` - Preview production build
