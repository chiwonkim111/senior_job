import { useState } from 'react';

function HomePage() {
  const [searchText, setSearchText] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleVoiceInput = () => {
    // Web Speech API를 사용한 음성 인식 (다음 단계에서 구현)
    setIsListening(true);

    // 음성 인식 기능은 향후 추가됩니다
    alert('음성 인식 기능은 곧 추가됩니다!');
    setIsListening(false);
  };

  const handleSearch = () => {
    if (searchText.trim()) {
      // 검색 기능 (다음 단계에서 구현)
      alert(`검색어: ${searchText}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full space-y-8">
        {/* 제목 */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            시니어 일자리 찾기
          </h1>
          <p className="text-xl text-gray-600">
            음성이나 텍스트로 간편하게 일자리를 찾아보세요
          </p>
        </div>

        {/* 음성 입력 버튼 */}
        <div className="flex justify-center">
          <button
            onClick={handleVoiceInput}
            className={`w-32 h-32 rounded-full shadow-lg transition-all duration-200 ${
              isListening
                ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                : 'bg-primary-500 hover:bg-primary-600'
            }`}
            aria-label="음성으로 검색하기"
          >
            <svg
              className="w-16 h-16 mx-auto text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
              />
            </svg>
          </button>
        </div>

        <p className="text-center text-lg text-gray-600">
          {isListening ? '듣고 있습니다...' : '마이크를 눌러 말씀해주세요'}
        </p>

        {/* 구분선 */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-lg">
            <span className="px-4 bg-white text-gray-500">또는</span>
          </div>
        </div>

        {/* 텍스트 입력 */}
        <div className="space-y-4">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="예: 경비원, 청소, 요리 등"
            className="w-full px-6 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:ring-4 focus:ring-primary-200"
            aria-label="직무 검색"
          />

          <button
            onClick={handleSearch}
            className="w-full py-4 text-xl font-bold text-white bg-primary-500 rounded-lg hover:bg-primary-600 shadow-lg transition-colors"
          >
            일자리 찾기
          </button>
        </div>

        {/* 도움말 버튼 */}
        <div className="text-center">
          <button className="text-lg text-primary-600 hover:text-primary-700 underline">
            사용 방법 보기
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
