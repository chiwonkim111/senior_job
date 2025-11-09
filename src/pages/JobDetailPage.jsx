function JobDetailPage() {
  // 임시 데이터
  const job = {
    title: '아파트 경비원',
    company: '○○아파트 관리사무소',
    location: '서울 강남구 역삼동',
    salary: '월 250만원',
    workTime: '주 5일, 오전 9시 - 오후 6시',
    requirements: ['만 55세 이상', '성실하신 분', '컴퓨터 기본 활용 가능'],
    description: '아파트 입주민의 안전과 편의를 위한 경비 업무를 담당합니다. 차량 출입 관리, 택배 관리, 시설물 점검 등의 업무를 수행합니다.',
    benefits: ['4대 보험', '식사 제공', '유니폼 제공'],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <button className="text-lg text-primary-600 hover:text-primary-700 mb-4">
            ← 목록으로
          </button>
          <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
          <p className="text-xl text-gray-700 mt-2">{job.company}</p>
        </div>
      </div>

      {/* 상세 정보 */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 space-y-8">
          {/* 기본 정보 */}
          <div className="space-y-4">
            <div className="flex items-start">
              <span className="text-xl font-bold text-gray-700 w-32">위치:</span>
              <span className="text-xl text-gray-900">{job.location}</span>
            </div>
            <div className="flex items-start">
              <span className="text-xl font-bold text-gray-700 w-32">급여:</span>
              <span className="text-xl text-gray-900">{job.salary}</span>
            </div>
            <div className="flex items-start">
              <span className="text-xl font-bold text-gray-700 w-32">근무시간:</span>
              <span className="text-xl text-gray-900">{job.workTime}</span>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* 업무 설명 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">업무 내용</h2>
            <p className="text-xl text-gray-700 leading-relaxed">{job.description}</p>
          </div>

          <hr className="border-gray-200" />

          {/* 지원 자격 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">지원 자격</h2>
            <ul className="space-y-2">
              {job.requirements.map((req, index) => (
                <li key={index} className="text-xl text-gray-700 flex items-start">
                  <span className="text-primary-500 mr-3">✓</span>
                  {req}
                </li>
              ))}
            </ul>
          </div>

          <hr className="border-gray-200" />

          {/* 복리후생 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">복리후생</h2>
            <ul className="space-y-2">
              {job.benefits.map((benefit, index) => (
                <li key={index} className="text-xl text-gray-700 flex items-start">
                  <span className="text-primary-500 mr-3">✓</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* 지원하기 버튼 */}
          <div className="pt-6">
            <button className="w-full py-4 text-xl font-bold text-white bg-primary-500 rounded-lg hover:bg-primary-600 shadow-lg transition-colors">
              이 일자리에 지원하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobDetailPage;
