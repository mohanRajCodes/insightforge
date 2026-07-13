import type { DataSet, ChartDataPoint } from '../types';

export function generateChartData(
    dataset: DataSet,
    column: string
): { data: ChartDataPoint[]; type: 'histogram' | 'bar' } {
    const values = dataset.rows.map((row) => row[column]);
    const nonNullValues = values.filter((v) => v !== null && v !== undefined && v !== '');

    // Check if numeric
    const numericValues = nonNullValues.map(Number).filter((v) => !isNaN(v));
    const isNumeric = numericValues.length > nonNullValues.length * 0.7;

    if (isNumeric) {
        return { data: createHistogramData(numericValues), type: 'histogram' };
    } else {
        return { data: createBarData(nonNullValues.map(String)), type: 'bar' };
    }
}

function createHistogramData(values: number[]): ChartDataPoint[] {
    const min = Math.min(...values);
    const max = Math.max(...values);
    const binCount = Math.min(10, Math.max(5, Math.ceil(Math.sqrt(values.length))));
    const binSize = (max - min) / binCount || 1;

    const bins: ChartDataPoint[] = [];

    for (let i = 0; i < binCount; i++) {
        const binStart = min + i * binSize;
        const binEnd = binStart + binSize;
        const count = values.filter((v) => {
            if (i === binCount - 1) return v >= binStart && v <= binEnd;
            return v >= binStart && v < binEnd;
        }).length;

        bins.push({
            name: `${binStart.toFixed(1)}-${binEnd.toFixed(1)}`,
            value: count,
        });
    }

    return bins;
}

function createBarData(values: string[]): ChartDataPoint[] {
    const counts: Record<string, number> = {};
    values.forEach((v) => {
        counts[v] = (counts[v] || 0) + 1;
    });

    return Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([name, value]) => ({
            name: name.length > 20 ? name.substring(0, 20) + '...' : name,
            value,
        }));
}

export function getChartTitle(type: 'histogram' | 'bar', column: string): string {
    if (type === 'histogram') {
        return `Distribution of ${column}`;
    }
    return `Top 10 Values in ${column}`;
}
