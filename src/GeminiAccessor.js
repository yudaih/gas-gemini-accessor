/**
 * GeminiAccessor: GAS用の Gemini API ラッパー
 */
class GeminiAccessor {
  /**
   * コンストラクター
   * @param {string} apiKey - GeminiのAPIキー
   * @param {string} model - 使用するモデル名 (デフォルト: gemini-flash-latest)
   */
  constructor(apiKey, model = 'gemini-flash-latest') {
    this.apiKey = apiKey;
    this.model = model;
    this.baseUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  }

  /**
   * テキストの生成を要求する
   * @param {string} prompt - AIへの指示
   * @return {string} 生成されたテキスト
   */
  generateText(prompt) {
    const url = `${this.baseUrl}?key=${this.apiKey}`;

    const payload = {
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    };

    const options = {
      method: 'POST',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true,
    };

    try {
      const response = UrlFetchApp.fetch(url, options);
      const json = JSON.parse(response.getContentText());

      if (response.getResponseCode() !== 200) {
        throw new Error(
          `API Error: ${json.error ? json.error.message : response.getContentText()}`,
        );
      }

      return json.candidates[0].content.parts[0].text;
    } catch (e) {
      console.error(`[GeminiAccessor Error] ${e.message}`);
      throw e;
    }
  }
}
