'use client';

import { useState } from 'react';

/**
 * AI 학생 행동 기록 시스템 클라이언트 UI
 * 다크 모드 스타일의 프리미엄 디자인 반영
 */
export default function Home() {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!inputText.trim()) {
      alert('행동 내용을 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/behavior', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '분석 중 오류가 발생했습니다.');
      }

      if (data.success) {
        setResult(data.data);
      } else {
        throw new Error(data.error || '분석 실패');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-zinc-100 p-6 md:p-12 font-sans selection:bg-purple-500/30">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header Section */}
        <header className="space-y-4">
          <div className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-medium tracking-wider">
            AI STUDENT LOG SYSTEM
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-zinc-400 to-zinc-600 bg-clip-text text-transparent">
            AI 학생 행동 기록 시스템
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl leading-relaxed">
            학생들의 행동을 자유롭게 입력하면, Gemini AI가 분석하여 구글 스프레드시트에 학생별로 자동 기록합니다.
          </p>
        </header>

        {/* Input Section */}
        <section className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
          <div className="relative bg-[#111111] border border-zinc-800 rounded-2xl overflow-hidden">
            <textarea
              className="w-full h-48 bg-transparent p-6 text-zinc-200 placeholder-zinc-600 resize-none focus:outline-none focus:ring-0 transition-colors"
              placeholder="예: 오늘 1번 김철수 학생은 수업 시간에 매우 집중하며 활발하게 참여했고, 2번 이영희 학생은 친구를 도와주는 배려심 있는 모습을 보였습니다."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            ></textarea>
            <div className="bg-zinc-900/50 p-4 border-t border-zinc-800 flex justify-between items-center">
              <span className="text-xs text-zinc-500">
                자연스러운 문장으로 입력하세요.
              </span>
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className={`px-8 py-2.5 rounded-xl font-semibold transition-all duration-300 ${isLoading
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                    : 'bg-white text-black hover:bg-zinc-200 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]'
                  }`}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin"></div>
                    분석 중...
                  </div>
                ) : (
                  '분석 및 기록'
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Status / Result Section */}
        <section className="space-y-6">
          {error && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {result && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-semibold text-zinc-200 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                분석 결과
              </h2>
              <div className="bg-[#111111] border border-zinc-800 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-zinc-900/50 text-zinc-400 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4 font-medium">번호</th>
                      <th className="px-6 py-4 font-medium">이름</th>
                      <th className="px-6 py-4 font-medium">행동 분석</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800">
                    {result.map((row, idx) => (
                      <tr key={idx} className="hover:bg-zinc-900/30 transition-colors">
                        <td className="px-6 py-4 text-zinc-400 font-mono text-sm">{row.번호}</td>
                        <td className="px-6 py-4 font-medium">{row.이름}</td>
                        <td className="px-6 py-4 text-zinc-300 leading-relaxed">{row.행동}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
