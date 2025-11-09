function SearchResultsPage() {
  // 임시 데이터 (실제로는 API에서 가져옵니다)
  const mockJobs = [
    {
      id: 1,
      title: '아파트 경비원',
      company: '○○아파트 관리사무소',
      location: '서울 강남구',
      salary: '월 250만원',
      tags: ['경비', '야간근무', '주5일'],
    },
    {
      id: 2,
      title: '건물 청소',
      company: '△△빌딩 관리',
      location: '서울 서초구',
      salary: '시급 12,000원',
      tags: ['청소', '오전근무', '주6일'],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-gray-900">검색 결과</h1>
          <p className="text-lg text-gray-600 mt-2">총 {mockJobs.length}개의 일자리</p>
        </div>
      </div>

      {/* 검색 결과 목록 */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="space-y-4">
          {mockJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-primary-300"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {job.title}
              </h2>
              <p className="text-xl text-gray-700 mb-2">{job.company}</p>
              <p className="text-lg text-gray-600 mb-4">
                {job.location} | {job.salary}
              </p>
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-base font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 홈으로 돌아가기 버튼 */}
        <div className="mt-8 text-center">
          <button className="px-8 py-3 text-lg font-bold text-primary-600 border-2 border-primary-600 rounded-lg hover:bg-primary-50">
            다시 검색하기
          </button>
        </div>
      </div>
    </div>
  );
}

export default SearchResultsPage;
