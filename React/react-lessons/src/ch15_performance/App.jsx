import { lazy, memo, Suspense, useCallback, useMemo, useState } from "react";

/*
  ch15. 성능 최적화 - memo, useCallback, useMemo, lazy

  [순서01] 리렌더링은 언제 일어날까?
  [순서02] React.memo - props가 같으면 다시 그리지 않기
  [순서03] useCallback - 함수 props 고정하기
  [순서04] useMemo - 무거운 계산 결과 기억하기
  [순서05] 언제 쓰고, 언제 안 써도 될까?
  [순서06] lazy + Suspense - 필요할 때 불러오기 (코드 분할)   → HeavyChart.jsx

  ※ 이 챕터는 콘솔 로그로 확인한다. F12 → Console 탭을 열어 둔다.
  ※ 개발 모드의 StrictMode 때문에 로그가 두 번씩 찍힐 수 있다. (ch03 [순서07]) 횟수보다 "찍히는지"를 본다.

  ※ 표시 규칙 (ch06과 같음)
    ❌ : 안 좋은 예제 / ✅ : 최종 코드
    - 이 챕터는 "비교"가 핵심이라 [순서01] Child, [순서03] 일반 함수 버튼 같은 ❌는 화면에 그대로 살려 두었다.
    - 그 밖의 ❌는 주석. ✅ 코드를 주석 처리하고 ❌ 코드를 풀어서 비교한다.


  [순서01] 리렌더링은 언제 일어날까?

  1) 자기 state가 바뀔 때
  2) 부모가 다시 렌더링될 때 → 자식은 props가 그대로여도 "모두" 다시 렌더링된다
  3) 사용하는 Context 값이 바뀔 때 (ch10)

  대부분은 이래도 충분히 빠르다. 문제가 되는 것은
  - 자식 컴포넌트가 아주 많을 때 (목록 수천 개)
  - 렌더링마다 무거운 계산을 할 때
*/


// ----- [순서01] ❌(비교용으로 살려 둠) 부모가 바뀌면 자식도 다시 그려진다 -----
function Child({ name }) {
  console.log(`[순서01] Child(${name}) 렌더링`);
  return <p>자식 컴포넌트 : {name}</p>;
}

function RerenderDemo() { // [순서01]
  const [count, setCount] = useState(0);
  return (
    <section>
      <h2>[순서01] 부모가 렌더링되면 자식도</h2>
      <button onClick={() => setCount(count + 1)}>부모 count + 1 ({count})</button>
      <Child name="홍길동" />
      <p style={{ color: "gray" }}>→ 버튼을 누를 때마다 콘솔에 Child 렌더링이 찍힌다. (name은 그대로인데!)</p>
    </section>
  );
}


/*
  [순서02] React.memo

  const MemoChild = memo(function Child(props) { ... });

  - 컴포넌트를 memo로 감싸면, 부모가 다시 렌더링되어도
    "props가 이전과 같으면" 다시 그리지 않고 이전 결과를 그대로 쓴다.
  - 비교는 얕은 비교(===)다. 숫자, 문자열은 값이 같으면 같다.
*/
const MemoChild = memo(function MemoChild({ name }) {
  console.log(`[순서02] MemoChild(${name}) 렌더링`);
  return <p>memo로 감싼 자식 : {name}</p>;
});

function MemoDemo() { // [순서02]
  const [count, setCount] = useState(0);
  return (
    <section>
      <h2>[순서02] React.memo</h2>
      <button onClick={() => setCount(count + 1)}>부모 count + 1 ({count})</button>
      {/* ❌ 객체를 그 자리에서 만들어 넘기기
          <MemoChild name={{ first: "홍길동" }} />   (MemoChild 안은 {name.first} 로 바꿔서 비교)
          → memo로 감쌌는데도 버튼을 누를 때마다 로그가 찍힌다.
            {"{ }"}는 렌더링마다 "새 객체"라서 내용이 같아도 === 비교에서 다르다고 본다. (함수도 같은 이유 → [순서03]) */}

      {/* ✅ */}
      <MemoChild name="홍길동" />
      <p style={{ color: "gray" }}>→ 처음 한 번만 찍히고, 버튼을 눌러도 MemoChild 로그가 안 찍힌다.</p>
    </section>
  );
}


/*
  [순서03] useCallback

  문제 : 함수 props를 넘기면 memo가 소용없다.
  - 컴포넌트 함수가 다시 실행될 때마다 그 안의 함수도 "새로" 만들어진다.
  - 내용이 같아도 새 함수 !== 이전 함수 → memo가 "props가 바뀌었다"고 판단

  해결 : const handleClick = useCallback(() => { ... }, [의존성]);
  - 의존성이 바뀌지 않으면 "같은 함수"를 계속 돌려준다.
  - 함수형 업데이트 setCount((prev) => prev + 1) 를 쓰면 의존성을 비울 수 있다. (ch04 [순서07])

  ※ useCallback은 memo로 감싼 자식에게 함수를 넘길 때 의미가 있다. 혼자 쓰면 효과 없다.
*/
const MemoButton = memo(function MemoButton({ label, onClick }) {
  console.log(`[순서03] MemoButton(${label}) 렌더링`);
  return <button onClick={onClick}>{label}</button>;
});

function CallbackDemo() { // [순서03]
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // ❌ (비교용으로 살려 둠) 렌더링마다 새 함수 → MemoButton이 매번 다시 그려짐
  const plainIncrease = () => setCount((prev) => prev + 1);

  // ❌ useCallback + [] 인데 함수 안에서 count를 직접 사용
  // const memoIncrease = useCallback(() => setCount(count + 1), []);
  // → [useCallback 함수]를 아무리 눌러도 count가 1에서 멈춘다!
  //   처음 만들 때의 count(0)를 계속 기억하는 "옛날 함수"라서 매번 0 + 1 = 1 만 넣는다.
  //   해결 : 함수형 업데이트 (prev) => prev + 1  또는 의존성에 [count] (그러면 count가 바뀔 때마다 새 함수)

  // ✅ 같은 함수 유지 → 입력창에 글자를 쳐도 MemoButton이 다시 그려지지 않음
  const memoIncrease = useCallback(() => setCount((prev) => prev + 1), []);

  return (
    <section>
      <h2>[순서03] useCallback</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="여기에 입력해 보세요" />
      <p>count : {count}</p>
      <MemoButton label="일반 함수" onClick={plainIncrease} />
      <MemoButton label="useCallback 함수" onClick={memoIncrease} />
      <p style={{ color: "gray" }}>→ 입력할 때마다 "일반 함수" 버튼만 렌더링 로그가 찍힌다.</p>
    </section>
  );
}


/*
  [순서04] useMemo

  const result = useMemo(() => 무거운계산(), [의존성]);

  - 의존성이 바뀔 때만 계산하고, 아니면 이전 결과를 그대로 쓴다.
  - useCallback은 "함수"를, useMemo는 "계산한 값"을 기억한다.
*/
const bigList = Array.from({ length: 20000 }, (_, i) => ({ id: i + 1, price: (i * 37) % 1000 }));

function MemoValueDemo() { // [순서04]
  const [minPrice, setMinPrice] = useState(500);
  const [dark, setDark] = useState(false);

  // ❌ 1. useMemo 없이 바로 계산
  // const filtered = bigList.filter((item) => item.price >= minPrice);
  // → [배경 바꾸기]만 눌러도 20000개를 다시 계산한다. (계산 결과는 그대로인데)

  // ❌ 2. 의존성 배열에 minPrice를 빠뜨림
  // const stats = useMemo(() => { ... }, []);
  // → 최소 가격을 바꿔도 처음 결과(500원 이상)가 그대로 나온다.

  // ✅
  const stats = useMemo(() => {
    console.log("[순서04] 20000개 필터링 + 합계 계산 실행");
    const filtered = bigList.filter((item) => item.price >= minPrice);
    const total = filtered.reduce((sum, item) => sum + item.price, 0);
    return { count: filtered.length, total };
  }, [minPrice]);

  return (
    <section style={{ background: dark ? "#333" : "white", color: dark ? "white" : "black" }}>
      <h2>[순서04] useMemo</h2>
      <label>
        최소 가격 : <input type="number" step="100" value={minPrice} onChange={(e) => setMinPrice(Number(e.target.value))} />
      </label>
      <button onClick={() => setDark(!dark)}>배경 바꾸기</button>
      <p>
        {minPrice}원 이상 상품 {stats.count.toLocaleString()}개 / 합계 {stats.total.toLocaleString()}원
      </p>
      <p style={{ color: "gray" }}>→ 배경을 바꿔도 계산 로그가 안 찍힌다. 최소 가격을 바꿀 때만 계산.</p>
    </section>
  );
}


/*
  [순서05] 언제 쓰고, 언제 안 써도 될까?

  쓰면 좋을 때
  - 목록 항목처럼 같은 컴포넌트가 아주 많이 반복될 때 → memo
  - memo 컴포넌트에 함수를 넘길 때 → useCallback
  - 렌더링마다 수천 개를 정렬 / 필터링하는 계산 → useMemo

  안 써도 될 때 (대부분)
  - 작은 컴포넌트, 간단한 계산 → 오히려 비교하는 비용이 더 든다.
  - "느린지 먼저 확인하고" 쓴다. (React DevTools의 Profiler 탭)

  참고 : React 팀은 이런 최적화를 빌드할 때 자동으로 해 주는 "React Compiler"를 만들고 있다.
        그래서 처음부터 모든 곳에 감쌀 필요는 없다. 원리를 알아 두는 것이 목표다.
*/


/*
  [순서06] lazy + Suspense - 코드 분할

  const HeavyChart = lazy(() => import("./HeavyChart.jsx"));

  <Suspense fallback={<p>불러오는 중...</p>}>
    <HeavyChart />
  </Suspense>

  - 앱을 빌드하면 모든 코드가 큰 파일 하나로 묶인다. → 첫 화면이 느려질 수 있다.
  - lazy로 불러온 컴포넌트는 따로 떼어 낸 파일이 되고, "처음 화면에 나올 때" 내려받는다.
  - 내려받는 동안 Suspense의 fallback이 보인다.
  - 페이지(라우트) 단위로 쓰는 경우가 가장 많다. (관리자 페이지, 마이페이지 ...)

  주의 : lazy는 컴포넌트 "밖"(파일 맨 위)에서 선언한다.
*/
// ✅ 파일 맨 위(컴포넌트 밖)에서 선언
const HeavyChart = lazy(() => import("./HeavyChart.jsx"));

// ❌ 컴포넌트 안에서 lazy 선언
// function LazyDemo() {
//   const HeavyChart = lazy(() => import("./HeavyChart.jsx"));
//   ...
// }
// → LazyDemo가 다시 렌더링될 때마다 "새 컴포넌트"가 만들어져서
//   차트가 매번 처음부터 다시 그려지고, 차트 안의 state도 초기화된다. (ch09 함수 안 styled와 같은 이유)

function LazyDemo() { // [순서06]
  const [show, setShow] = useState(false);
  return (
    <section>
      <h2>[순서06] lazy + Suspense</h2>
      <button onClick={() => setShow(!show)}>{show ? "차트 숨기기" : "차트 보기"}</button>
      {show && (
        <Suspense fallback={<p>⏳ 차트 불러오는 중...</p>}>
          <HeavyChart />
        </Suspense>
      )}
      <p style={{ color: "gray" }}>→ Network 탭 : [차트 보기]를 처음 누를 때 HeavyChart.jsx를 내려받는다.</p>
    </section>
  );
}


export default function App() {
  return (
    <div>
      <h1>ch15. 성능 최적화</h1>
      <RerenderDemo />
      <MemoDemo />
      <CallbackDemo />
      <MemoValueDemo />
      <LazyDemo />
    </div>
  );
}
