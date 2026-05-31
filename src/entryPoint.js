/**
 * GeminiAccessorのインスタンスを作成します。
 * 外部プロジェクトからライブラリとして使用する場合、この関数を経由して呼び出します。
 * @param {string} apiKey GeminiBot の API キー
 * @param {string} model Gemini のモデル（必要であれば指定）
 * @return {GeminiAccessor} GeminiAccessor インスタンス
 */
function create(apiKey, model = undefined) {
  return new GeminiAccessor(apiKey, model);
}
