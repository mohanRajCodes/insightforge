export interface DataSet {
    fileName: string;
    headers: string[];
    rows: Record<string, unknown>[];
    totalRows: number;
    totalColumns: number;
}

export interface DataSummary {
    totalRows: number;
    totalColumns: number;
    columns: ColumnInfo[];
    missingValues: Record<string, number>;
    numericalSummary: Record<string, NumericalStats>;
}

export interface ColumnInfo {
    name: string;
    dtype: 'number' | 'string' | 'boolean' | 'date' | 'unknown';
    sampleValues: unknown[];
    uniqueCount: number;
    nullCount: number;
}

export interface NumericalStats {
    count: number;
    mean: number;
    std: number;
    min: number;
    q25: number;
    median: number;
    q75: number;
    max: number;
}

export interface ChartConfig {
    type: 'histogram' | 'bar' | 'line' | 'pie';
    column: string;
    data: ChartDataPoint[];
}

export interface ChartDataPoint {
    name: string;
    value: number;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
}

export type AppTab = 'api-key' | 'upload' | 'summary' | 'ai-chat' | 'charts' | 'insights';
