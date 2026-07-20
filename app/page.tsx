"use client";

import { useState } from "react";
import { CATEGORIES } from "@/lib/constants";

interface ClassificationResult {
  label: number;
  category: string;
  reason: string;
}

export default function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClassify = async () => {
    // Clear previous state
    setError(null);
    setResult(null);

    // Validate input
    if (!text.trim()) {
      setError("민원 내용을 입력해주세요");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/classify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "분류 실패");
      }

      const data: ClassificationResult = await response.json();
      setResult(data);
      setText(""); // Clear input after successful classification
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && e.ctrlKey) {
      handleClassify();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <main className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            민원 자동분류 시스템
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            민원 내용을 입력하면 AI가 자동으로 분류합니다
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-6">
          {/* Input Section */}
          <div className="mb-6">
            <label htmlFor="complaint" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              민원 내용 <span className="text-red-500">*</span>
            </label>
            <textarea
              id="complaint"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="민원 내용을 입력하세요. (Ctrl+Enter로 빠르게 분류)"
              disabled={loading}
              className="w-full h-32 p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 dark:bg-gray-700 dark:text-white resize-none transition-colors"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Ctrl+Enter 또는 아래 버튼으로 분류 요청
            </p>
          </div>

          {/* Button */}
          <button
            onClick={handleClassify}
            disabled={loading || !text.trim()}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors duration-200"
          >
            {loading ? "분류 중..." : "분류 요청"}
          </button>

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 dark:bg-red-900 border-l-4 border-red-500 rounded">
              <p className="text-red-700 dark:text-red-200 font-medium">오류</p>
              <p className="text-red-600 dark:text-red-300 text-sm mt-1">{error}</p>
            </div>
          )}

          {/* Result */}
          {result && (
            <div className="mt-8 pt-8 border-t-2 border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                분류 결과
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Category Box */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 p-6 rounded-lg">
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-300 mb-2">
                    분류 카테고리
                  </p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                    {result.category}
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mt-3">
                    라벨: <span className="font-semibold">#{result.label}</span>
                  </p>
                </div>

                {/* Reason Box */}
                <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900 dark:to-indigo-800 p-6 rounded-lg">
                  <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300 mb-2">
                    분류 근거
                  </p>
                  <p className="text-indigo-900 dark:text-indigo-100 leading-relaxed">
                    {result.reason}
                  </p>
                </div>
              </div>

              {/* Category Reference */}
              <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  카테고리 분류 기준
                </p>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-400">
                  {Object.entries(CATEGORIES).map(([key, value]) => (
                    <div key={key}>
                      <span className="font-medium">[{key}]</span> {value}
                    </div>
                  ))}
                </div>
              </div>

              {/* New Classification Button */}
              <button
                onClick={() => {
                  setResult(null);
                  setError(null);
                  setText("");
                }}
                className="w-full mt-6 py-2 px-4 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-900 dark:text-white font-medium rounded-lg transition-colors duration-200"
              >
                다시 분류하기
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          이 서비스는 AI 기반의 자동분류이며, 정확도 향상을 위해 지속적으로 개선되고 있습니다.
        </p>
      </main>
    </div>
  );
}
