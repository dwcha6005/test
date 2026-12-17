import { useEffect, useRef, useState } from "react";

/*
  ch06 실습 - useEffect와 useRef

  < 문제 1. 페이지 제목 > [기초]
  ① 장바구니 개수 state(cartCount)를 만들고 [담기] 버튼으로 1씩 늘리시오.
  ② cartCount가 바뀔 때마다 브라우저 탭 제목을 "장바구니 (3)" 으로 바꾸시오. (의존성 배열 [cartCount])

  < 문제 2. 자동 포커스 > [기초]
  ① 화면이 처음 나타날 때 검색 입력창에 자동으로 포커스가 가게 하시오. (useRef + useEffect [])

  < 문제 3. 할 일 목록 불러오기 > [응용]
  URL : https://jsonplaceholder.typicode.com/todos?userId=1
  ① 처음 화면에 나타날 때 할 일 목록을 불러와 완료된 항목은 줄긋기로 표시하시오.
  ② 로딩 중에는 "불러오는 중...", 실패하면 에러 메시지와 [다시 시도] 버튼을 표시하시오.
     힌트) reloadKey state를 만들어 의존성 배열에 넣고, [다시 시도]를 누르면 reloadKey를 1 늘린다.

  < 문제 4. 스톱워치 > [응용]
  ① [시작]을 누르면 0.1초마다 시간이 올라가고, [정지]를 누르면 멈추게 하시오.
  ② setInterval의 id는 useRef에 저장하시오. (화면에 보여 줄 값이 아니므로 state가 아니다)
  ③ 스톱워치가 화면에서 사라질 때 타이머가 정리되도록 하시오. ([스톱워치 숨기기] 버튼으로 확인)

  < 문제 5. 검색 디바운스 > [심화]
  URL : https://dummyjson.com/products/search?q=검색어&limit=5&select=title
  ① 입력이 멈추고 0.5초 뒤에만 검색하시오. (useEffect + setTimeout + 정리 함수에서 clearTimeout)
  ② 빈 검색어면 결과를 비우시오.
  ③ 늦게 온 이전 응답은 무시하시오. (ignore 플래그)

  ※ 표시 규칙 (App.jsx와 같음)
    ❌ : 학생들이 자주 쓰는 틀린 답 (주석 처리)
    ✅ : 정답 (실행되는 코드)
    → ✅ 코드를 주석 처리하고 ❌ 코드를 풀어서 비교한다.
*/


// < 문제 1 >
function PageTitle() {
  const [cartCount, setCartCount] = useState(0);

  // ❌ 1. 본문에 바로 쓰기
  // document.title = `장바구니 (${cartCount})`;
  // → 동작은 한다. 하지만 바깥 작업(탭 제목)은 useEffect로 옮기는 것이 규칙이다. ([순서01])

  // ❌ 2. 의존성 배열 []
  // useEffect(() => {
  //   document.title = `장바구니 (${cartCount})`;
  // }, []);
  // → 처음 "장바구니 (0)"에서 안 바뀐다. effect 안에서 cartCount를 쓰면 배열에도 넣는다.

  // ✅
  useEffect(() => {
    document.title = `장바구니 (${cartCount})`;
  }, [cartCount]);

  return (
    <section>
      <h2>문제 1. 페이지 제목</h2>
      <button onClick={() => setCartCount(cartCount + 1)}>담기</button> {cartCount}개
    </section>
  );
}


// < 문제 2 >
function AutoFocus() {
  const inputRef = useRef(null);

  // ❌ 1. 본문에서 바로 focus
  // inputRef.current.focus();
  // → "Cannot read properties of null" 에러. 처음 렌더링 중에는 <input>이 아직 없어서 null이다.

  // ❌ 2. document.querySelector 사용
  // useEffect(() => {
  //   document.querySelector("input").focus();
  // }, []);
  // → 동작은 하지만 화면의 "첫 번째 input"을 찾는다. 다른 문제의 input이 먼저 있으면 엉뚱한 곳에 포커스.
  //   React에서는 ref로 "이 컴포넌트의 input"을 정확히 가리킨다.

  // ✅
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <section>
      <h2>문제 2. 자동 포커스</h2>
      <input ref={inputRef} placeholder="검색어 (자동 포커스)" />
    </section>
  );
}


// < 문제 3 >
function TodoLoader() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // ❌ 의존성 배열을 [] 로 둠
  // useEffect(() => { ...아래와 같은 코드... }, []);
  // → [다시 시도]를 눌러 reloadKey가 바뀌어도 effect가 다시 실행되지 않는다. 버튼이 아무 일도 안 함
  //   [reloadKey]를 넣어야 "reloadKey가 바뀔 때 = 다시 시도할 때" 다시 불러온다.

  // ✅
  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError(null);
      // ❌ setError(null)을 빼면
      // → 다시 시도해서 성공해도 이전 에러 메시지가 남아서 목록이 안 보인다.

      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/todos?userId=1");
        if (!res.ok) throw new Error(`요청 실패 (${res.status})`);
        const data = await res.json();
        if (!ignore) setTodos(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  return (
    <section>
      <h2>문제 3. 할 일 불러오기</h2>
      {loading && <p>불러오는 중...</p>}
      {error && (
        <p style={{ color: "crimson" }}>
          {error} <button onClick={() => setReloadKey(reloadKey + 1)}>다시 시도</button>
        </p>
      )}
      {!loading && !error && (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
              {todo.title}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}


// < 문제 4 >
function Stopwatch() {
  const [time, setTime] = useState(0); // 0.1초 단위

  // ❌ 1. 타이머 id를 일반 변수에 저장 (아래 start, stop의 timerRef.current도 timerId로 바꿔서 비교)
  // let timerId = null;
  // → [정지]를 눌러도 안 멈춘다!
  //   0.1초 뒤 setTime → 다시 렌더링 → let timerId = null 로 새로 만들어진다.
  //   stop()이 보는 timerId는 null → clearInterval(null) → 아무것도 안 멈춤

  // ❌ 2. 타이머 id를 state에 저장
  // const [timerId, setTimerId] = useState(null);
  // → 동작은 한다. 하지만 화면에 보여 줄 값도 아닌데 바꿀 때마다 렌더링이 한 번 더 일어난다.

  // ✅ ref : 다시 렌더링돼도 값이 유지되고, 바꿔도 렌더링이 안 일어난다.
  const timerRef = useRef(null);

  const start = () => {
    if (timerRef.current !== null) return; // 이미 동작 중
    // ❌ 위 줄을 빼면 [시작]을 여러 번 누를 때 타이머가 여러 개 생겨서 빨라지고, [정지]로 하나만 멈춘다.
    timerRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 100);
  };

  const stop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  // ❌ 아래 정리 effect를 빼면
  // → [시작] 후 [스톱워치 숨기기]를 눌러도 타이머가 뒤에서 계속 돈다. ([순서03] 정리 함수 없는 타이머와 같은 문제)

  // ✅ 화면에서 사라질 때 정리
  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div>
      <p style={{ fontSize: 24, fontWeight: "bold" }}>{(time / 10).toFixed(1)}초</p>
      <button onClick={start}>시작</button>
      <button onClick={stop}>정지</button>
      <button
        onClick={() => {
          stop();
          setTime(0);
        }}
      >
        리셋
      </button>
    </div>
  );
}

function StopwatchSection() {
  const [show, setShow] = useState(true);

  return (
    <section>
      <h2>문제 4. 스톱워치</h2>
      <button onClick={() => setShow(!show)}>{show ? "스톱워치 숨기기" : "스톱워치 보이기"}</button>
      {show && <Stopwatch />}
    </section>
  );
}


// < 문제 5 >
function DebounceSearch() {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("");

  // ❌ 1. 디바운스 없이 바로 요청
  // useEffect(() => {
  //   fetch(`https://dummyjson.com/products/search?q=${keyword}&limit=5&select=title`)
  //     .then((res) => res.json())
  //     .then((data) => setResults(data.products));
  // }, [keyword]);
  // → "phone"을 치면 p, ph, pho, phon, phone 요청이 5번 나간다. (Network 탭 확인)

  // ✅
  useEffect(() => {
    if (keyword.trim() === "") {
      setResults([]);
      setStatus("");
      return;
    }

    let ignore = false;

    const timer = setTimeout(async () => {
      setStatus("검색 중...");
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(keyword)}&limit=5&select=title`
        );
        const data = await res.json();
        if (!ignore) {
          setResults(data.products);
          setStatus(data.products.length === 0 ? "검색 결과 없음" : `${data.products.length}건`);
        }
      } catch (err) {
        if (!ignore) setStatus(err.message);
      }
    }, 500);

    return () => {
      ignore = true;
      clearTimeout(timer); // 0.5초 안에 다시 입력하면 이전 예약 취소
    };
    // ❌ 2. clearTimeout(timer)를 빼면
    // → 0.5초씩 "늦게" 나갈 뿐, 결국 글자마다 요청이 다 나간다. (디바운스가 안 됨)
    // ❌ 3. ignore = true를 빼면
    // → 이전 검색의 응답이 늦게 오면 지금 검색어와 다른 결과가 화면에 남을 수 있다. ([순서05] BadPosts2)
  }, [keyword]);

  return (
    <section>
      <h2>문제 5. 검색 디바운스</h2>
      <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="예: phone" /> {status}
      <ul>
        {results.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </section>
  );
}


export default function Practice() {
  return (
    <div>
      <h1>ch06 실습 정답</h1>
      <PageTitle />
      <AutoFocus />
      <TodoLoader />
      <StopwatchSection />
      <DebounceSearch />
    </div>
  );
}
