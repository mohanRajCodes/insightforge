import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import type { DataSet, DataSummary, ColumnInfo, NumericalStats } from '../types';

export async function parseFile(file: File): Promise<DataSet> {
    const ext = file.name.toLowerCase();

    if (ext.endsWith('.csv')) {
        return parseCSV(file);
    } else if (ext.endsWith('.xlsx') || ext.endsWith('.xls')) {
        return parseExcel(file);
    } else {
        throw new Error('Invalid file type. Please upload only CSV or Excel files.');
    }
}

function parseCSV(file: File): Promise<DataSet> {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                const headers = results.meta.fields || [];
                const rows = results.data as Record<string, unknown>[];
                resolve({
                    fileName: file.name,
                    headers,
                    rows,
                    totalRows: rows.length,
                    totalColumns: headers.length,
                });
            },
            error: (error) => reject(error),
        });
    });
}

function parseExcel(file: File): Promise<DataSet> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target?.result as ArrayBuffer);
                const workbook = XLSX.read(data, { type: 'array' });
                const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                const jsonData = XLSX.utils.sheet_to_json<Record<string, unknown>>(firstSheet);

                if (jsonData.length === 0) {
                    reject(new Error('The Excel file appears to be empty.'));
                    return;
                }

                const headers = Object.keys(jsonData[0]);
                resolve({
                    fileName: file.name,
                    headers,
                    rows: jsonData,
                    totalRows: jsonData.length,
                    totalColumns: headers.length,
                });
            } catch (err) {
                reject(err);
            }
        };
        reader.onerror = () => reject(new Error('Failed to read file.'));
        reader.readAsArrayBuffer(file);
    });
}

function detectColumnType(values: unknown[]): ColumnInfo['dtype'] {
    const nonNullValues = values.filter((v) => v !== null && v !== undefined && v !== '');

    if (nonNullValues.length === 0) return 'unknown';

    const allNumbers = nonNullValues.every((v) => !isNaN(Number(v)));
    if (allNumbers) return 'number';

    const allBooleans = nonNullValues.every(
        (v) => typeof v === 'boolean' || String(v).toLowerCase() === 'true' || String(v).toLowerCase() === 'false'
    );
    if (allBooleans) return 'boolean';

    // Simple date detection
    const datePatterns = nonNullValues.filter((v) => {
        const str = String(v);
        return /\d{4}[-/]\d{1,2}[-/]\d{1,2}/.test(str) || !isNaN(Date.parse(str));
    });
    if (datePatterns.length > nonNullValues.length * 0.5) return 'date';

    return 'string';
}

function computeNumericalStats(values: number[]): NumericalStats {
    const sorted = [...values].sort((a, b) => a - b);
    const n = sorted.length;
    const mean = sorted.reduce((a, b) => a + b, 0) / n;
    const variance = sorted.reduce((sum, v) => sum + (v - mean) ** 2, 0) / n;

    return {
        count: n,
        mean: Number(mean.toFixed(4)),
        std: Number(Math.sqrt(variance).toFixed(4)),
        min: sorted[0],
        q25: sorted[Math.floor(n * 0.25)],
        median: sorted[Math.floor(n * 0.5)],
        q75: sorted[Math.floor(n * 0.75)],
        max: sorted[n - 1],
    };
}

export function generateDataSummary(dataset: DataSet): DataSummary {
    const { headers, rows } = dataset;

    const columns: ColumnInfo[] = headers.map((header) => {
        const values = rows.map((row) => row[header]);
        const nonNullValues = values.filter((v) => v !== null && v !== undefined && v !== '');
        const nullCount = values.length - nonNullValues.length;
        const uniqueValues = new Set(nonNullValues.map(String));
        const dtype = detectColumnType(values);

        return {
            name: header,
            dtype,
            sampleValues: nonNullValues.slice(0, 5),
            uniqueCount: uniqueValues.size,
            nullCount,
        };
    });

    const missingValues: Record<string, number> = {};
    columns.forEach((col) => {
        if (col.nullCount > 0) {
            missingValues[col.name] = col.nullCount;
        }
    });

    const numericalSummary: Record<string, NumericalStats> = {};
    columns
        .filter((col) => col.dtype === 'number')
        .forEach((col) => {
            const numericValues = rows
                .map((row) => Number(row[col.name]))
                .filter((v) => !isNaN(v));
            if (numericValues.length > 0) {
                numericalSummary[col.name] = computeNumericalStats(numericValues);
            }
        });

    return {
        totalRows: dataset.totalRows,
        totalColumns: dataset.totalColumns,
        columns,
        missingValues,
        numericalSummary,
    };
}

/**
 * Build context for RAG-like queries by creating text chunks from the dataset.
 * Similar to LangChain's RecursiveCharacterTextSplitter behavior.
 */
export function buildRAGContext(dataset: DataSet): string[] {
    const { headers, rows } = dataset;
    const chunks: string[] = [];
    const CHUNK_SIZE = 1000;

    // Create header row
    const headerStr = headers.join(' | ');
    chunks.push(`Business Data Columns: ${headerStr}\nTotal Rows: ${rows.length}\nTotal Columns: ${headers.length}`);

    // Create data chunks
    let currentChunk = '';
    for (let i = 0; i < rows.length; i++) {
        const rowStr = headers.map((h) => `${h}: ${rows[i][h]}`).join(' | ');

        if ((currentChunk + rowStr).length > CHUNK_SIZE) {
            if (currentChunk) chunks.push(currentChunk);
            currentChunk = rowStr;
        } else {
            currentChunk += (currentChunk ? '\n' : '') + rowStr;
        }
    }
    if (currentChunk) chunks.push(currentChunk);

    return chunks;
}

/**
 * Retrieve the most relevant chunks for a given question.
 * Simple keyword-based retrieval (simulating FAISS vector search).
 */
export function retrieveRelevantChunks(chunks: string[], question: string, k: number = 4): string[] {
    const keywords = question
        .toLowerCase()
        .split(/\s+/)
        .filter((w) => w.length > 2);

    // Score each chunk by keyword overlap
    const scored = chunks.map((chunk, index) => {
        const lowerChunk = chunk.toLowerCase();
        let score = 0;
        keywords.forEach((kw) => {
            if (lowerChunk.includes(kw)) score++;
        });
        return { index, score, chunk };
    });

    // Sort by score descending, return top k
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, k).map((s) => s.chunk);
}
