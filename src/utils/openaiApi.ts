import OpenAI from 'openai';

let openaiClient: OpenAI | null = null;

export function initOpenAI(apiKey: string): OpenAI {
    openaiClient = new OpenAI({
        apiKey,
        dangerouslyAllowBrowser: true,
    });
    return openaiClient;
}

export function getOpenAI(): OpenAI {
    if (!openaiClient) {
        throw new Error('OpenAI client not initialized. Please set your API key first.');
    }
    return openaiClient;
}

export async function askBusinessQuestion(
    question: string,
    contextChunks: string[]
): Promise<string> {
    const client = getOpenAI();
    const context = contextChunks.join('\n\n');

    const response = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        temperature: 0,
        messages: [
            {
                role: 'system',
                content: `You are InsightForge, an AI Business Intelligence Assistant.

Your job is to analyze the uploaded business data and answer the user's question.

Use only the given business data context.
Do not guess anything outside the provided data.

Explain the answer in simple business language.

Provide the answer in this format:

**1. Direct Answer**
(Your direct answer here)

**2. Key Insight**
(An important insight derived from the data)

**3. Reason**
(Why this answer is supported by the data)

**4. Business Recommendation**
(Actionable recommendation based on the analysis)`,
            },
            {
                role: 'user',
                content: `Business Data Context:\n${context}\n\nUser Question:\n${question}`,
            },
        ],
    });

    return response.choices[0]?.message?.content || 'No response generated.';
}

export async function generateAutoInsights(
    dataSample: string,
    columnNames: string[],
    totalRows: number
): Promise<string> {
    const client = getOpenAI();

    const response = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        temperature: 0,
        messages: [
            {
                role: 'system',
                content: `You are a Business Intelligence Analyst.

Analyze the given business dataset sample and provide comprehensive insights.

Provide the output in this format:

**1. Business Summary**
(A clear summary of what this dataset represents)

**2. Key Trends**
(Identified patterns and trends in the data)

**3. Possible Problems**
(Issues or anomalies detected in the data)

**4. Business Opportunities**
(Potential opportunities based on the data)

**5. Recommendations**
(Actionable recommendations for the business)

**6. Suggested Charts**
(Recommend specific charts/visualizations that would be useful)

Use simple and clear language. Be specific with numbers when available.`,
            },
            {
                role: 'user',
                content: `Dataset Info:
- Total Rows: ${totalRows}
- Columns: ${columnNames.join(', ')}

Dataset Sample:
${dataSample}`,
            },
        ],
    });

    return response.choices[0]?.message?.content || 'No insights generated.';
}

export async function validateApiKey(apiKey: string): Promise<boolean> {
    try {
        const client = new OpenAI({
            apiKey,
            dangerouslyAllowBrowser: true,
        });
        await client.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: 'Hello' }],
            max_tokens: 5,
        });
        return true;
    } catch {
        return false;
    }
}
