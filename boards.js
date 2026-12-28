// 결과물 예시 그림. 모두 같은 가상의 카페 '모퉁이'를 분석한 내용이다.
// 월 3,000잔 × 5,000원 = 1,500만 원, 비용 1,350만 원, 한 달 25일 영업(하루 120잔)
const hl = t => `<mark>${t}</mark>`;
const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const table = (head, rows, cls = "") =>
  `<table class="bt ${cls}"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map(r => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join("")}</tr>`).join("")}</tbody></table>`;
const end = t => `<p class="bend">${t}</p>`;
const cell = (t, body, on) => `<div class="cell${on ? " on" : ""}"><b>${t}</b>${body}</div>`;
// 네 칸·아홉 칸 그림의 바깥 이름표
const axes = (y, x, inner) => `<div class="axes"><span class="ay">${y}</span>${inner}<span class="ax${x[0] === "←" ? " l" : ""}">${x}</span></div>`;
const dot = (x, y, r, t, on) => `<span class="dot${on ? " on" : ""}" style="left:${x}%;top:${y}%;--r:${r}px"><i></i><em>${t}</em></span>`;

const BOARDS = {
  "as-is-to-be": () => `<div class="gap3">
      <div class="col"><h4>지금 모습</h4><dl><dt>오후 2~5시 판매</dt><dd>하루 15잔</dd><dt>한 달 안에 다시 온 손님</dt><dd>22%</dd><dt>월 매출</dt><dd>1,500만 원</dd></dl></div>
      <div class="col mid"><h4>차이</h4><dl><dt>&nbsp;</dt><dd>+10잔</dd><dt>&nbsp;</dt><dd>+13%p</dd><dt>&nbsp;</dt><dd>+190만 원</dd></dl></div>
      <div class="col goal"><h4>석 달 뒤 모습</h4><dl><dt>오후 2~5시 판매</dt><dd>하루 25잔</dd><dt>한 달 안에 다시 온 손님</dt><dd>35%</dd><dt>월 매출</dt><dd>1,690만 원</dd></dl></div>
    </div>${end(`풀 문제는 ${hl("오후 2~5시에 하루 10잔을 더 파는 것")}`)}`,

  "mece": () => `<div class="two">
      <div class="col"><h4>고치기 전</h4><p class="muted">손님 종류로 나눔</p><div class="venn"><span>단골</span><span>직장인</span><span>20대</span></div><p>20대 직장인 단골은 세 곳에 모두 들어갑니다.</p></div>
      <div class="col goal"><h4>고친 뒤</h4><p class="muted">시간대로 나눔 (월 매출 1,500만 원)</p>
        <div class="bars">${[["오전 8~11시", 600, 40], ["점심 11~2시", 510, 34], ["오후 2~5시", 188, 12.5, 1], ["저녁 5~8시", 202, 13.5]].map(b => `<div class="${b[3] ? "on" : ""}"><span>${b[0]}</span><i><u style="width:${b[2] * 2.2}%"></u></i><b>${b[1]}만</b></div>`).join("")}</div></div>
    </div>${end(`겹치는 매출이 없고, 비중이 가장 작은 곳은 ${hl("오후 2~5시")}`)}`,

  "logic-tree": () => `<div class="tree"><div class="root">오후 매출을 <br>어떻게 늘릴까?</div><div class="brs">
      ${[["새 손님을 부른다", [["근처 사무실에 단체 주문 안내", 1], ["'오후에 일하기 좋은 자리' 알리기"]]], ["손님이 다시 오게 한다", [["오전 손님에게 오후 쿠폰 주기", 1], ["원두 바뀌는 날 문자 보내기"]]], ["한 번에 더 사게 한다", [["커피와 디저트 세트 만들기"], ["계산대 옆에 원두 두기"]]]]
        .map(([a, b]) => `<div class="br"><div class="nd">${a}</div><div class="lv">${b.map(x => `<div>${x[1] ? hl(x[0]) : x[0]}</div>`).join("")}</div></div>`).join("")}
    </div></div>${end("표시한 두 가지는 이번 주에 바로 시작할 수 있음")}`,

  "fact-to-insight": () => `<div class="chain">
      <div><h4>사실</h4><p>오후 2~5시에 하루 15잔만 팔림</p><p>설문 40명 중 26명이 “오후에 여는지 몰랐다”고 답함</p><small>판매 기록 25일, 매장 설문</small></div>
      <div><h4>의미</h4><p>맛이나 가격 때문이 아니라, 오후에 갈 만한 곳으로 떠올리지 못함</p><small>확신 정도는 중간. 오지 않는 사람은 조사하지 않음</small></div>
      <div class="on"><h4>제안</h4><p>${hl("오전 손님 컵에 ‘오후 2~5시 1,000원 할인’ 스티커를 붙인다")}</p><small>2주 동안 해 보고 하루 20잔을 넘으면 계속함</small></div>
    </div>`,

  "matrix": () => axes("효과 큼 ↑", "드는 힘 많음 →", `<div class="plot q4"><span class="qn" style="left:0;top:0">먼저 하기</span><span class="qn" style="left:50%;top:0">계획 세워 하기</span><span class="qn" style="left:0;top:50%">틈날 때 하기</span><span class="qn" style="left:50%;top:50%">하지 않기</span>
      ${dot(8, 24, 8, "오후 쿠폰", 1)}${dot(20, 38, 8, "디저트 세트", 1)}${dot(56, 26, 8, "사무실 단체 주문")}${dot(16, 74, 8, "메뉴판 바꾸기")}${dot(76, 78, 8, "매장 공사")}</div>`) + end(`이번 달에는 ${hl("오후 쿠폰과 디저트 세트")}부터`),

  "swot": () => `<div class="g2">${cell("강점", li(["원두를 직접 볶음", "단골 300명"]))}${cell("약점", li(["자리가 12석뿐", "오후 손님이 적음"]))}${cell("기회", li(["근처에 사무실이 늘어남", "좋은 원두를 찾는 사람이 많아짐"]))}${cell("위협", li(["1,500원 커피점이 생김", "원두 값이 오름"]))}</div>
    ${end(`강점 × 기회 전략은 ${hl("자리가 필요 없는 사무실 단체 주문")}`)}`,

  "five-forces": () => `<div class="forces">${[["f1", "새로 들어올 경쟁자", 3, "작은 돈으로 열 수 있음"], ["f2", "공급자", 2, "원두 거래처를 바꿀 수 있음"], ["f3", "기존 경쟁자", 3, "걸어서 5분 안에 7곳"], ["f4", "구매자", 3, "다른 카페로 옮기기 쉬움"], ["f5", "대체재", 2, "편의점 커피, 사무실 커피 머신"]]
      .map(([c, n, l, d]) => `<div class="${c}${l === 3 ? " hot" : ""}"><b>${n}</b><span class="lv3" data-l="${l}"><i></i><i></i><i></i>${l === 3 ? "높음" : "중간"}</span><small>${d}</small></div>`).join("")}</div>
    ${end(`가격으로 싸우면 남는 돈이 없음. ${hl("옮기기 아까운 이유")}를 만들어야 함`)}`,

  "pestel": () => table(["분야", "변화", "영향"], [
      ["정치", "동네 가게 지원 사업 모집", "<b class='up'>기회</b>"], ["경제", hl("원두 값이 오름"), "<b class='dn'>위협</b>"], ["사회", "디카페인을 찾는 손님이 늘어남", "<b class='up'>기회</b>"],
      ["기술", "미리 주문하는 앱이 흔해짐", "<b class='up'>기회</b>"], ["환경", "일회용 컵 규칙이 강해질 수 있음", "<b class='dn'>위협</b>"], ["법", "직원 근무 규정이 바뀔 수 있음", "<b class='dn'>위협</b>"]]) + end("원두 값부터 대응. 석 달 치 가격을 미리 계약"),

  "pqc": () => table(["항목", "지금", "추천안"], [["가격(P)", "5,000원", "5,200원"], ["판매량(Q)", "3,000잔", "3,250잔"], ["매출(P×Q)", "1,500만 원", "1,690만 원"], ["비용(C)", "1,350만 원", "1,390만 원"]], "num") +
    `<div class="profit"><div><span>지금 이익</span><i style="width:30%"></i><b>150만 원</b></div><div class="on"><span>추천안 이익</span><i style="width:60%"></i><b>300만 원</b></div></div>` + end(`200원 올리고 하루 10잔을 더 팔면 ${hl("이익이 두 배")}`),

  "vrio": () => table(["자원", "가치", "드묾", "따라 하기<br>어려움", "잘 쓰고<br>있음", "판정"], [
      ["직접 볶는 기술", "O", "O", "O", "X", hl("앞설 수 있지만 <br>못 쓰고 있음")], ["단골 300명 기록", "O", "O", "X", "–", "잠깐 앞섬"], ["커피 머신", "O", "X", "–", "–", "경쟁자와 비슷"], ["12석 매장", "X", "–", "–", "–", "경쟁에서 불리"]], "ox") + end("볶는 모습을 보여 주고 원두도 따로 팔기"),

  "generic-strategies": () => `<div class="lab2"><span></span><span>싸게</span><span>다르게</span><span>넓은<br>시장</span>${cell("원가 우위", "<p>1,500원 커피점</p>")}${cell("차별화", "<p>큰 브랜드 카페</p>")}<span>좁은<br>시장</span>${cell("원가 집중", "<p>무인 커피 자판기</p>")}${cell("차별화 집중", `<p>${hl("우리 카페")}<br>직접 볶은 원두를 찾는 동네 손님</p>`, 1)}</div>
    ${end("하지 않을 일은 1,500원 커피 따라 하기, 메뉴 40개로 늘리기")}`,

  "stp": () => `<div class="chain stp"><div><h4>나누기</h4><p>출근길에 들르는 직장인</p><p>${hl("오후에 혼자 일하는 사람")}</p><p>주말에 오는 가족</p></div>
      <div><h4>고르기</h4><p><b>오후에 혼자 일하는 사람</b></p><p>빈자리가 많은 시간에 오고, 한 번 오면 디저트도 삽니다.</p></div>
      <div class="on"><h4>자리 잡기</h4><p class="big">“두 시간 일하기 좋은, 원두가 맛있는 동네 카페”</p></div></div>`,

  "jtbd": () => `<div class="job"><small>해내려는 일</small><p>집에서 일이 손에 안 잡히는 오후에, ${hl("두 시간만 집중해서 일을 끝내고 싶다")}. 그래서 저녁은 마음 편히 쉴 수 있게.</p></div>
    <div class="g2">${cell("지금 대신 쓰는 것", li(["집 식탁은 자꾸 딴짓하게 됨", "도서관은 통화하기 어려움", "스터디 카페는 두 시간만 쓰기 비쌈"]))}${cell("오기를 막는 걱정", li(["오래 앉아 있으면 눈치 보임", "콘센트 자리가 있을지 모름"]))}</div>
    ${end(`커피보다 ${hl("눈치 안 보이는 두 시간 자리")}를 먼저 알리기`)}`,

  "rfm": () => table(["고객 무리", "최근 방문", "방문 횟수", "쓴 돈", "할 일"], [
      ["단골", "3일 전", "월 12회", "6만 원", "새 원두 먼저 맛보기"], [hl("떠나는 단골"), "45일 전", "월 8회였음", "4만 원", hl("안부 문자와 무료 한 잔")], ["새 손님", "5일 전", "1회", "5천 원", "두 번째 방문 쿠폰"], ["떠난 손님", "180일 전", "1회", "5천 원", "보내지 않음"]], "rfm") + end("쓴 돈은 한 달 평균. 떠나는 단골부터 연락"),

  "bcg-matrix": () => axes("시장 성장률 높음 ↑", "← 상대 점유율 높음", `<div class="plot q4"><span class="qn" style="left:0;top:0">스타</span><span class="qn" style="left:50%;top:0">물음표</span><span class="qn" style="left:0;top:50%">캐시카우</span><span class="qn" style="left:50%;top:50%">도그</span>
      ${dot(20, 28, 13, "디저트")}${dot(66, 26, 9, "원두 구독", 1)}${dot(13, 76, 23, "아메리카노")}${dot(70, 78, 7, "생과일주스")}</div>`) + end(`아메리카노로 번 돈을 ${hl("원두 구독")}에 쓰기. 원 크기는 매출`),

  "mckinsey-matrix": () => axes("시장 매력 높음 ↑", "← 경쟁력 높음", `<div class="plot q9">${["g", "g", "s", "g", "s", "h", "s", "h", "h"].map(c => `<u class="${c}"></u>`).join("")}
      ${dot(35.5, 17, 9, "사무실 단체 주문", 1)}${dot(1.5, 50, 14, "매장 커피")}${dot(36, 50, 8, "원두 구독")}${dot(75, 82, 8, "배달")}</div>`) +
    `<p class="key"><span class="g"></span>투자 <span class="s"></span>골라서 투자 <span class="h"></span>줄이기</p>` + end(`투자는 ${hl("사무실 단체 주문")} → 매장 커피 → 원두 구독 순서`),

  "ansoff-matrix": () => `<div class="lab2"><span></span><span>기존 제품</span><span>새 제품</span><span>기존<br>시장</span>${cell("시장 침투", "<p>오전 손님에게 오후 쿠폰</p><small>위험 낮음</small>")}${cell("제품 개발", "<p>단골에게 원두 구독</p><small>위험 중간</small>")}<span>새<br>시장</span>${cell("시장 개발", `<p>${hl("근처 사무실에 단체 주문")}</p><small>위험 중간</small>`, 1)}${cell("다각화", "<p>커피 교실 열기</p><small>위험 높음</small>")}</div>
    ${end("사무실 3곳에 한 달 동안 먼저 팔아 보기")}`,
};
const board = f => `<figure class="board" aria-label="${f.name} 결과물 예시">${BOARDS[f.id]()}</figure>`;
