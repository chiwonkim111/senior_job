function HelpPage() {
  const faqs = [
    {
      question: '음성 검색은 어떻게 사용하나요?',
      answer: '홈 화면의 큰 마이크 버튼을 누르고 원하는 직무를 말씀해주세요. 예를 들어 "경비원 일자리 찾아줘"라고 말씀하시면 됩니다.',
    },
    {
      question: '어떤 일자리를 찾을 수 있나요?',
      answer: '만 55세 이상 시니어를 위한 다양한 일자리를 찾을 수 있습니다. 경비, 청소, 요리, 배달, 상담 등 여러 분야의 일자리가 있습니다.',
    },
    {
      question: '검색 결과가 너무 많아요',
      answer: '더 구체적으로 검색해보세요. "서울 강남구 경비원"처럼 지역과 직무를 함께 말씀하시면 더 정확한 결과를 볼 수 있습니다.',
    },
    {
      question: '지원은 어떻게 하나요?',
      answer: '마음에 드는 일자리를 선택한 후 "지원하기" 버튼을 누르면 담당자의 연락처를 확인할 수 있습니다.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <button className="text-lg text-primary-600 hover:text-primary-700 mb-4">
            ← 홈으로
          </button>
          <h1 className="text-3xl font-bold text-gray-900">도움말</h1>
          <p className="text-xl text-gray-600 mt-2">자주 묻는 질문</p>
        </div>
      </div>

      {/* FAQ 목록 */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-start">
                <span className="text-primary-500 mr-3">Q.</span>
                {faq.question}
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed pl-8">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        {/* AI 챗봇 안내 */}
        <div className="mt-12 bg-primary-50 border-2 border-primary-200 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            💬 AI 도우미와 대화하기
          </h2>
          <p className="text-xl text-gray-700 mb-6">
            궁금한 점이 있으시면 AI 도우미에게 물어보세요. 친절하게 답변해드립니다.
          </p>
          <button className="px-8 py-4 text-xl font-bold text-white bg-primary-500 rounded-lg hover:bg-primary-600 shadow-lg transition-colors">
            AI 도우미 시작하기
          </button>
        </div>

        {/* 연락처 */}
        <div className="mt-8 text-center">
          <p className="text-lg text-gray-600">
            더 궁금한 점이 있으시면 고객센터로 연락해주세요
          </p>
          <p className="text-xl font-bold text-primary-600 mt-2">
            📞 1234-5678
          </p>
          <p className="text-lg text-gray-600 mt-1">
            평일 오전 9시 - 오후 6시
          </p>
        </div>
      </div>
    </div>
  );
}

export default HelpPage;
