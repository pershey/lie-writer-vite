// React + Vite 初期プロトタイプ: うそまぜライター
// src/components/ComposePage.jsx

import { useState } from 'react';

function ComposePage({ originalText, setOriginalText, setAlteredText, setFakePart, goToQuiz }) {
  const [mode, setMode] = useState('auto'); // 'auto' or 'manual'
  const [loading, setLoading] = useState(false);

  const callFakeAPI = async (text) => {
    const res = await fetch('/api/fakify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    const data = await res.json();
    return data;
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const { alteredText, fakePart } = await callFakeAPI(originalText);
      setAlteredText(alteredText);
      setFakePart(fakePart);
      goToQuiz();
    } catch (err) {
      alert('嘘の生成に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">新規文章の作成</h2>
      <textarea
        className="w-full h-40 p-2 border rounded mb-4"
        value={originalText}
        onChange={(e) => setOriginalText(e.target.value)}
        placeholder="ここにあなたの文章を書いてください"
      />

      <div className="mb-4">
        <label className="mr-4">
          <input
            type="radio"
            name="mode"
            value="auto"
            checked={mode === 'auto'}
            onChange={() => setMode('auto')}
          /> AIに嘘を混ぜてもらう
        </label>
        <label>
          <input
            type="radio"
            name="mode"
            value="manual"
            checked={mode === 'manual'}
            onChange={() => setMode('manual')}
            disabled
          /> 自分で嘘を選ぶ（準備中）
        </label>
      </div>

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading ? '生成中…' : '👉 嘘を混ぜる'}
      </button>
    </div>
  );
}

export default ComposePage;


// src/components/QuizPage.jsx

function QuizPage({ text, setUserGuess, goToAnswer }) {
  const handleGuess = () => {
    const guess = window.prompt('どの文が嘘だと思いますか？該当文をコピペしてください');
    if (guess) setUserGuess(guess);
    goToAnswer();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">どの文が嘘でしょう？</h2>
      <p className="mb-6 whitespace-pre-wrap border p-3 rounded bg-gray-50">{text}</p>
      <button
        className="bg-green-500 text-white px-4 py-2 rounded"
        onClick={handleGuess}
      >
        ✅ 答え合わせ
      </button>
    </div>
  );
}

export default QuizPage;


// src/components/AnswerPage.jsx

function AnswerPage({ fakePart, userGuess, goBack }) {
  const isCorrect = fakePart.trim() === userGuess.trim();

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">答え合わせ</h2>

      <div className="mb-4">
        <p className="font-semibold">あなたの答え：</p>
        <p className="border p-2 rounded bg-gray-100">{userGuess}</p>
      </div>

      <div className="mb-4">
        <p className="font-semibold">正解：</p>
        <p className="border p-2 rounded bg-yellow-100">{fakePart}</p>
      </div>

      <div className="mb-6">
        {isCorrect ? (
          <p className="text-green-600 font-bold">🎉 正解です！</p>
        ) : (
          <p className="text-red-600 font-bold">❌ 残念、不正解です。</p>
        )}
      </div>

      <button
        className="bg-gray-500 text-white px-4 py-2 rounded"
        onClick={goBack}
      >
        🔁 もう一度
      </button>
    </div>
  );
}

export default AnswerPage;
