// 1. 가상의 학교 학사일정 API 데이터 (서버에서 가져온 JSON 형태)
const academicCalendarAPI = {
    "2026학년도 1학기": [
        { event: "수강신청", startDate: "2026-03-02", endDate: "2026-03-06", link: "https://univ.ac.kr/notice/1" },
        { event: "중간고사", startDate: "2026-04-20", endDate: "2026-04-24", link: "https://univ.ac.kr/notice/2" },
        { event: "기말고사", startDate: "2026-06-15", endDate: "2026-06-19", link: "https://univ.ac.kr/notice/3" },
        { event: "여름방학", startDate: "2026-06-22", endDate: "2026-08-31", link: "https://univ.ac.kr/notice/4" }
    ]
};

// 2. 챗봇 핵심 엔진 함수
function 학사일정_챗봇_엔진(userMessage) {
    const semesterData = academicCalendarAPI["2026학년도 1학기"];
    let responseMessage = "";
    let matchFound = false;

    // 사용자의 입력 메시지에서 키워드 매칭 (자연어 처리 및 의도 파악 단계)
    for (let item of semesterData) {
        if (userMessage.includes(item.event)) {
            responseMessage = `📅 요청하신 [${item.event}] 일정 안내입니다.\n` +
                              `• 기간: ${item.startDate} ~ ${item.endDate}\n` +
                              `• 상세 공지 바로가기: ${item.link}\n` +
                              `더 궁금한 일정이 있으시면 언제든 물어보세요!`;
            matchFound = true;
            break;
        }
    }

    // 예외 처리 (수업에서 배운 환각 현상 방지 및 윤리적 필터링 반영)
    if (!matchFound) {
        responseMessage = "❌ 죄송합니다. 학사일정(수강신청, 중간고사, 기말고사, 여름방학 등)에 관련된 키워드로 다시 질문해 주세요.";
    }

    return responseMessage;
}

// 3. 챗봇 구동 및 테스트 시뮬레이션
console.log("🤖 챗봇: 안녕하세요! 2026학년도 1학기 학사일정 안내 챗봇입니다.");
console.log("----------------------------------------------------------------");

// 테스트 케이스 1: 정상적인 키워드 입력
const testInput1 = "기말고사 기간이 언제야?";
console.log(`👤 학생: ${testInput1}`);
console.log(`🤖 챗봇:\n${학사일정_챗봇_엔진(testInput1)}`);
console.log("----------------------------------------------------------------");

// 테스트 케이스 2: 범위 외 질문 입력 (예외 처리 작동)
const testInput2 = "오늘 학식 메뉴 뭐야?";
console.log(`👤 학생: ${testInput2}`);
console.log(`🤖 챗봇:\n${학사일정_챗봇_엔진(testInput2)}`);
