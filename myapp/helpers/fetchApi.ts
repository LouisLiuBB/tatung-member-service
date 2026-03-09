// helpers/fetchHelper.ts
import to from 'await-to-js';

export async function fetchApi<T>(
    url: string,
    options: RequestInit
): Promise<T> {
    const [fetchErr, response] = await to(fetch(url, options));
    if (fetchErr) throw fetchErr;

    if (!response.ok) {
        const text = await response.text();
        let data: any = text;
        try {
            data = JSON.parse(text);  // 解析成物件
        } catch {
            // 解析失敗，保持原始文字
        }

        const error = new Error();
        (error as any).status = response.status;
        (error as any).data = data; // 附帶原始 API 資料
        throw error;
    }

    const [jsonErr, data] = await to(response.json() as Promise<T>);
    if (jsonErr) throw jsonErr;

    return data;
}