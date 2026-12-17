import { useEffect, useRef, useState } from "react";

/*
  ch06. useEffect와 useRef

  [순서01] useEffect 기본 - 렌더링 "후"에 실행되는 코드
  [순서02] 의존성 배열 - 언제 다시 실행할지 정하기
  [순서03] 정리(cleanup) 함수 - 타이머 정리, 화면에서 사라질 때
  [순서04] 서버 데이터 불러오기 - fetch + 로딩 / 에러 (14_fetch 연결)
  [순서05] 값이 바뀔 때마다 다시 요청하기 + 늦게 온 응답 무시
  [순서06] useRef - DOM 요소 접근 (포커스)
  [순서07] useRef - 렌더링과 상관없는 값 저장
  [순서08] useEffect가 필요 없는 경우

  ※ 인터넷 연결 필요 (JSONPlaceholder)

  ※ 표시 규칙 ([순서04]부터)
    ❌ : 안 좋은 예제 (주석 처리되어 있음)
    ✅ : 최종 코드 (실행되는 코드)
    - 짧은 ❌ 코드  : 같은 컴포넌트 안에 주석으로 넣어 두었다.
                      → ✅ 코드를 주석 처리하고 ❌ 코드를 풀어서 비교한다.
    - 긴 ❌ 코드    : BadUsers1 처럼 컴포넌트를 따로 만들었다.
                      → 맨 아래 App에서 <BadUsers1 /> 줄의 주석을 풀어서 비교한다.
    - 시연이 끝나면 반드시 다시 주석 처리한다. (무한 요청, 타이머가 남아 있으면 다른 예제가 느려진다)
*/

const API = "https://jsonplaceholder.typicode.com";


/*
  [순서01] useEffect 기본

  useEffect(() => {
    // 화면이 그려진 "후"에 실행할 코드
  }, [의존성 배열]);

  컴포넌트 함수는 "화면에 무엇을 그릴지 계산"하는 곳이다.
  그 밖의 작업(서버 요청, 타이머, document.title 변경 등)을 "부수 효과(side effect)"라고 하며
  useEffect 안에서 처리한다.
*/
function Basic() { // [순서01]
  const [count, setCount] = useState(0);

  console.log("[Basic] 1. 렌더링 중 (화면 그리기 전)");  

  useEffect(() => {
    console.log("[Basic] 2. useEffect 실행 (화면 그린 후)");
    document.title = `클릭 ${count}회`;
  });

  return (
    <section>
      <h2>[순서01] useEffect 기본</h2>
      <button onClick={() => setCount(count + 1)}>클릭 {count}</button>
      <span> (브라우저 탭 제목이 바뀐다)</span>
    </section>
  );
}


/*
  [순서02] 의존성 배열

  useEffect(fn)            : 매 렌더링마다 실행
  useEffect(fn, [])        : 처음 화면에 나타날 때(마운트) 한 번만 실행
  useEffect(fn, [a, b])    : 처음 + a 또는 b가 바뀔 때마다 실행

  effect 안에서 사용하는 state, props는 의존성 배열에 넣는다.
*/
function Deps() { // [순서02]
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  
  console.log("count가 바뀜:", count);   // 그냥 본문에 씀
  // => text가 변경되어도 실행됨

  useEffect(() => {
    console.log("count가 바뀜:", count);
  }, [count]);
  // => count가 변경되어야 실햄됨

  const [logs, setLogs] = useState([]);
  const addLog = (msg) => setLogs((prev) => [...prev.slice(-5), msg]);

  // addLog(`[count] → count가 ${count}(으)로 바뀜`);
  // => 무한로딩

  useEffect(() => {
    addLog("[] → 처음 한 번만");
  }, []);

  useEffect(() => {
    addLog(`[count] → count가 ${count}(으)로 바뀜`);
  }, [count]);

  useEffect(() => {
    if (text !== "") addLog(`[text] → text가 "${text}"(으)로 바뀜`);
  }, [text]);

  return (
    <section>
      <h2>[순서02] 의존성 배열</h2>
      <button onClick={() => setCount(count + 1)}>count + 1</button>{" "}
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="text 입력" />
      <ol>
        {logs.map((log, i) => (
          <li key={i}>{log}</li>
        ))}
      </ol>
    </section>
  );
}


/*
  [순서03] 정리(cleanup) 함수

  useEffect(() => {
    const id = setInterval(...);
    return () => clearInterval(id);   ← 정리 함수
  }, []);

  정리 함수가 실행되는 때
  - 컴포넌트가 화면에서 사라질 때(언마운트)
  - 의존성 값이 바뀌어 effect가 다시 실행되기 직전

  정리하지 않으면 컴포넌트가 사라져도 타이머가 계속 돌아간다. (13_async 01의 clearInterval과 같은 이유)
*/
function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // setInterval(() => {            // 본문에 그냥 씀
  //   console.log("tick");
  //   setTime(new Date().toLocaleTimeString());
  // }, 1000);
  // => tick이 기하급수적으로 늘어남
  //    1. 처음 랜더링 시 타이머 1개가 만들어진다.
  //    2. 1초뒤 setTime이 실행되고, 화면이 다시 그려진다. (타이머 2개)
  //    3. 다시 그릴 때마다 계속 하나씩 늘어난다.

  // useEffect(() => {
  //   setInterval(() => {
  //     console.log("tick");
  //     setTime(new Date().toLocaleTimeString());
  //   }, 1000);
  // }, []);   // 처음 한 번만 → 타이머 1개
  // => 시계가 화면에 없어도 계속 "tick"이 찍힘

  useEffect(() => {
    // console.log("[Clock] 타이머 시작");
    const id = setInterval(() => {
      console.log("tick");
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => {
      // console.log("[Clock] 타이머 정리");
      clearInterval(id);
    }; 
  }, []);

  return <p style={{ fontSize: 22, fontWeight: "bold" }}>{time}</p>;
}

function Cleanup() { // [순서03]
  const [show, setShow] = useState(true);

  return (
    <section>
      <h2>[순서03] 정리 함수</h2>
      <button onClick={() => setShow(!show)}>{show ? "시계 숨기기" : "시계 보이기"}</button>
      {show && <Clock />}
    </section>
  );
}


/*
  =====================================================================
  [순서04] 서버 데이터 불러오기 (14_fetch + 13_async 03의 3가지 상태)
  =====================================================================

  - 처음 화면에 나타날 때 한 번 불러온다. → 의존성 배열 []
  - useEffect의 함수 자체에는 async를 붙일 수 없다.
    → 안에서 async 함수를 만들고 바로 호출한다.
  - 로딩 / 성공 / 에러 상태를 각각 state로 관리한다.

  ❌ 비교 : BadUsers1, BadUsers2, BadUsers3 (App에서 주석 해제 → F12 Network 탭 확인)
            ❌1, ❌2는 무한 요청이므로 2~3초만 보고 바로 다시 주석!
*/
function BadUsers1() { // [순서04-❌1]
  const [users, setUsers] = useState([]);

  // ❌ useEffect 없이 본문에서 fetch
  fetch(API + "/users")
    .then((response) => response.json())
    .then((data) => setUsers(data));
  // → fetch → setUsers → 다시 렌더링 → 본문이 또 실행 → 또 fetch → ... 무한 요청
  //   데이터가 같아도 data는 매번 "새 배열"이라 React는 바뀐 것으로 본다. 그래서 멈추지 않는다.
  //   Network 탭에서 users 요청이 끝없이 쌓인다.

  return (
    <section style={{ background: "#fff3f3" }}>
      <h2>[순서04-❌1] 본문에서 fetch</h2>
      <p>회원 {users.length}명 (Network 탭 확인)</p>
    </section>
  );
}

function BadUsers2() { // [순서04-❌2]
  const [users, setUsers] = useState([]);

  // ❌ useEffect는 썼지만 의존성 배열 [] 을 빼먹음
  useEffect(() => {
    fetch(API + "/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  });
  // → ❌1과 결과가 똑같다. (무한 요청)
  //   배열이 없으면 "렌더링될 때마다" 실행이기 때문이다.
  //   ★ 학생들이 실제로 가장 많이 하는 실수

  return (
    <section style={{ background: "#fff3f3" }}>
      <h2>[순서04-❌2] 의존성 배열 빼먹음</h2>
      <p>회원 {users.length}명 (Network 탭 확인)</p>
    </section>
  );
}

function BadUsers3() { // [순서04-❌3]
  const [users, setUsers] = useState([]);

  // ❌ useEffect 함수에 바로 async를 붙임
  useEffect(async () => {
    const response = await fetch(API + "/users");
    const data = await response.json();
    setUsers(data);
  }, []);
  // → 화면 전체가 하얗게 깨진다. 콘솔 에러
  //     "useEffect must not return anything besides a function..."
  //     "destroy is not a function"
  //   useEffect는 정리 함수(function)를 돌려받아야 하는데, async 함수는 무조건 Promise를 돌려준다.
  //   StrictMode가 정리 함수를 실행하려다가 Promise를 함수처럼 부르게 되어 에러가 난다.
  //   (배포 버전에서도 정리 함수를 쓸 수 없게 된다 → [순서05] ignore 불가)

  return (
    <section style={{ background: "#fff3f3" }}>
      <h2>[순서04-❌3] useEffect(async ...)</h2>
      <p>회원 {users.length}명 (콘솔 경고 확인)</p>
    </section>
  );
}

function Users() { // [순서04]
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ 안에서 async 함수를 만들고 호출 + []
  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(API + "/users");

        if (!response.ok) {
          throw new Error(`요청 실패 (${response.status})`);
        }
        // ❌ 위의 if (!response.ok) 검사를 빼면
        // → fetch는 404여도 에러를 던지지 않는다. (서버가 "응답"은 했기 때문)
        //   주소를 /userz 로 바꾸면 { } 가 users에 들어가서 users.map 에러로 화면이 깨진다.

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  return (
    <section>
      <h2>[순서04] 데이터 불러오기</h2>
      {loading && <p>불러오는 중...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </section>
  );
}


/*
  =====================================================================
  [순서05] 값이 바뀔 때마다 다시 요청 + 늦게 온 응답 무시
  =====================================================================

  - userId가 바뀔 때마다 게시글을 다시 불러온다. → [userId]
  - 회원을 빠르게 바꾸면 이전 요청의 응답이 늦게 와서 화면을 덮어쓸 수 있다. (13_async 03 [순서7])
    → 정리 함수에서 ignore = true 로 표시하고, 응답이 왔을 때 ignore면 무시한다.

  ※ 시연용 지연 : 응답 순서가 뒤바뀌는 상황을 일부러 만든다. (실제 코드에는 없는 줄)
    번호가 작을수록 늦게 온다. 1번 회원 2초, 5번 회원 0.4초
    → 1번 → 5번으로 빠르게 바꾸면 5번 응답이 먼저 오고, 1번 응답이 나중에 온다.
    시연 : 2번 선택 → 글이 나오면 → 1번 선택 → 곧바로 5번 선택 (2초 기다리기)

  ❌ 비교 : BadPosts1, BadPosts2 (App에서 주석 해제)
*/
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function BadPosts1() { // [순서05-❌1]
  const [userId, setUserId] = useState(1);
  const [posts, setPosts] = useState([]);

  // ❌ effect 안에서 userId를 쓰는데 의존성 배열이 []
  useEffect(() => {
    async function loadPosts() {
      const response = await fetch(`${API}/posts?userId=${userId}&_limit=3`);
      const data = await response.json();
      setPosts(data);
    }
    loadPosts();
  }, []);
  // → 처음(1번 회원) 한 번만 불러온다.
  //   회원 선택을 바꿔도 다시 요청하지 않아서 계속 1번 회원 글만 보인다.

  return (
    <section style={{ background: "#fff3f3" }}>
      <h2>[순서05-❌1] 의존성 배열에 userId 빠짐</h2>
      <select value={userId} onChange={(e) => setUserId(Number(e.target.value))}>
        {[1, 2, 3, 4, 5].map((id) => (
          <option key={id} value={id}>
            {id}번 회원
          </option>
        ))}
      </select>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            {post.userId}번 회원 : {post.title}
          </li>
        ))}
      </ul>
    </section>
  );
}

function BadPosts2() { // [순서05-❌2]
  const [userId, setUserId] = useState(1);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  // ❌ [userId]는 넣었지만 ignore(정리 함수)가 없음
  useEffect(() => {
    async function loadPosts() {
      setLoading(true);
      await wait((6 - userId) * 400); // 시연용 지연
      const response = await fetch(`${API}/posts?userId=${userId}&_limit=3`);
      const data = await response.json();
      setPosts(data);
      setLoading(false);
    }
    loadPosts();
  }, [userId]);
  // → 1번 → 5번으로 빠르게 바꾸면
  //   5번 글이 먼저 나왔다가, 늦게 온 1번 응답이 덮어써서 "5번 회원 선택인데 1번 회원 글"이 남는다.

  return (
    <section style={{ background: "#fff3f3" }}>
      <h2>[순서05-❌2] ignore 없음</h2>
      <select value={userId} onChange={(e) => setUserId(Number(e.target.value))}>
        {[1, 2, 3, 4, 5].map((id) => (
          <option key={id} value={id}>
            {id}번 회원
          </option>
        ))}
      </select>
      {loading ? (
        <p>불러오는 중...</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              {post.userId}번 회원 : {post.title}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Posts() { // [순서05]
  const [userId, setUserId] = useState(1);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ [userId] + 정리 함수에서 ignore
  useEffect(() => {
    let ignore = false;

    async function loadPosts() {
      setLoading(true);
      await wait((6 - userId) * 400); // 시연용 지연 (BadPosts2와 같은 조건)
      const response = await fetch(`${API}/posts?userId=${userId}&_limit=3`);
      const data = await response.json();

      if (!ignore) {
        setPosts(data);
        setLoading(false);
      }
    }

    loadPosts();

    return () => {
      ignore = true; // 다음 요청이 시작되면 이전 요청의 결과는 무시
    };
  }, [userId]);

  return (
    <section>
      <h2>[순서05] 의존성이 바뀌면 다시 요청</h2>
      <select value={userId} onChange={(e) => setUserId(Number(e.target.value))}>
        {[1, 2, 3, 4, 5].map((id) => (
          <option key={id} value={id}>
            {id}번 회원
          </option>
        ))}
      </select>
      {loading ? (
        <p>불러오는 중...</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              {post.userId}번 회원 : {post.title}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}


/*
  =====================================================================
  [순서06] useRef - DOM 요소 접근
  =====================================================================

  const inputRef = useRef(null);
  <input ref={inputRef} />
  inputRef.current  → 실제 input DOM 요소 (document.querySelector로 찾은 것과 같음)

  React에서는 대부분 state로 화면을 바꾸지만,
  포커스 주기, 스크롤 이동처럼 "DOM을 직접 다뤄야 하는 일"에 ref를 사용한다.

  ❌ 비교 : BadFocus (App에서 주석 해제)
*/
function BadFocus() { // [순서06-❌]
  const [text, setText] = useState("");
  const [list, setList] = useState([]);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") {
      inputRef.current.focus();
      return;
    }

    setList([...list, text]);
    inputRef.current.value = ""; // ❌ ref로 DOM을 직접 비움 (기존 자료 방식)
    inputRef.current.focus();
  };
  // → "abc" 입력 후 Enter : 목록에는 추가되는데 입력창이 안 비워진다!
  //   text state는 여전히 "abc"라서, setList로 다시 렌더링될 때
  //   React가 value={text} 대로 입력창을 "abc"로 다시 채워 버린다.
  //   value={text}로 연결된 입력창은 state가 주인이다. → 비우기는 setText("")

  return (
    <section style={{ background: "#fff3f3" }}>
      <h2>[순서06-❌] ref로 입력창 비우기</h2>
      <form onSubmit={handleSubmit}>
        <input ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} placeholder="입력 후 Enter" />
        <button type="submit">추가</button>
      </form>
      <p>{list.join(", ")}</p>
    </section>
  );
}

function Focus() { // [순서06]
  const [text, setText] = useState("");
  const [list, setList] = useState([]);
  const inputRef = useRef(null);

  // ❌ 렌더링 중(본문)에 ref 사용
  // inputRef.current.focus();
  // → 처음 렌더링 때는 아직 <input>이 화면에 없어서 inputRef.current가 null이다.
  //   "Cannot read properties of null" 에러
  //   ref는 이벤트 함수나 useEffect 안에서 사용한다. (Practice 문제 2)

  const handleSubmit = (e) => {
    debugger;
    e.preventDefault();
    if (text.trim() === "") {
      inputRef.current.focus(); // 비어 있으면 입력창으로 커서 이동
      return;
    }

    setList([...list, text]);
    setText(""); // ✅ 입력창 비우기는 state로!
    inputRef.current.focus(); // 다음 입력을 위해 포커스 유지
  };

  return (
    <section>
      <h2>[순서06] useRef - 포커스</h2>
      <form onSubmit={handleSubmit}>
        <input ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} placeholder="입력 후 Enter" />
        <button type="submit">추가</button>
      </form>
      <p>{list.join(", ")}</p>
    </section>
  );
}


/*
  =====================================================================
  [순서07] useRef - 렌더링과 상관없는 값 저장
  =====================================================================

  ref.current 값은
  - 바꿔도 화면이 다시 그려지지 않는다. (state와 차이)
  - 다시 렌더링되어도 값이 유지된다. (일반 변수와 차이)

  종류         값이 바뀌면 다시 렌더링?   렌더링 후 값 유지?
  ------------------------------------------------------------
  일반 변수    X                          X (매번 초기화)
  state        O                          O
  ref          X                          O

  사용 예 : 타이머 id 저장, 이전 값 기억, 화면에 보여 줄 필요 없는 횟수 세기
*/
function RefBox() { // [순서07]
  const [count, setCount] = useState(0);
  const clickRef = useRef(0);
  let normal = 0;

  const handleRef = () => {
    clickRef.current += 1;
    normal += 1;
    console.log(`ref : ${clickRef.current} / 일반 변수 : ${normal}`);
  };
  // → 콘솔 : ref는 1, 2, 3 ... 계속 늘어난다.
  //          일반 변수는 state 버튼을 누를 때마다(다시 렌더링) 0부터 다시 시작한다.

  return (
    <section>
      <h2>[순서07] useRef - 값 저장</h2>
      <button onClick={handleRef}>ref 증가 (화면 그대로, 콘솔 확인)</button>
      <button onClick={() => setCount(count + 1)}>state 증가 (다시 렌더링)</button>
      <p>
        {/* 비교를 보여 주려고 렌더링 중에 ref를 읽었다. 실제로는 화면에 보여 줄 값은 state로 만든다. */}
        state : {count} / ref : {clickRef.current}
      </p>
      <p style={{ color: "gray" }}>ref를 여러 번 누른 뒤 state 버튼을 누르면 ref 값이 그때 화면에 반영된다.</p>
    </section>
  );
}

/*
  [순서07] 렌더링 횟수 세기 - 세 가지 방법 비교
  입력창에 글자를 칠 때마다 다시 렌더링된다. 몇 번 렌더링됐는지 F12 콘솔로 확인한다.
  (❌ 코드는 하나씩 주석을 풀어서 비교)
*/
function RenderCount() { // [순서07]
  const [text, setText] = useState("");

  // ❌ 1. 일반 변수로 세기
  // let normalCount = 0;
  // normalCount += 1;
  // console.log(`[RenderCount] ❌ 일반 변수 : ${normalCount}회`);
  // → 항상 1회. 렌더링될 때마다 let normalCount = 0 부터 다시 시작한다.

  // ❌ 2. state로 세기  (주석을 풀면 화면이 멈춘다! 확인 후 바로 다시 주석)
  // const [stateCount, setStateCount] = useState(0);
  // useEffect(() => {
  //   setStateCount(stateCount + 1);
  // });
  // → setStateCount → 다시 렌더링 → effect 실행 → 또 setStateCount → ... 무한 반복
  //   콘솔의 ✅ ref 숫자가 순식간에 수천 회로 올라가고 브라우저가 느려진다.
  //   "센다"는 행동 자체가 렌더링을 일으키기 때문이다.

  // ✅ 3. ref로 세기 : 값은 유지되고, 바꿔도 렌더링이 안 일어난다.
  const countRef = useRef(0);
  useEffect(() => {
    countRef.current += 1;
    console.log(`[RenderCount] ✅ ref : ${countRef.current}회`);
  });
  // ※ 처음에 1회, 2회가 연달아 찍히는 건 StrictMode 때문이다. (정상)

  return (
    <section>
      <h2>[순서07] 렌더링 횟수 세기 (F12 콘솔 확인)</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="글자를 입력해 보기" />
    </section>
  );
}


/*
  =====================================================================
  [순서08] useEffect가 필요 없는 경우
  =====================================================================

  state로 "계산할 수 있는 값"은 effect로 따로 저장하지 않고 렌더링 중에 바로 계산한다.
  effect는 "React 바깥"과 연결할 때(서버, 타이머, 브라우저 API) 사용한다.

  ❌ 비교 : BadFullName (App에서 주석 해제 → F12 콘솔에서 렌더링 횟수 비교)
*/
function BadFullName() { // [순서08-❌]
  const [last, setLast] = useState("홍");
  const [first, setFirst] = useState("길동");
  const [fullName, setFullName] = useState("");

  // ❌ 계산하면 되는 값을 state + useEffect로 따로 저장
  useEffect(() => {
    setFullName(last + first);
  }, [last, first]);
  // → 동작은 한다. 하지만
  //   ① 글자 하나 칠 때마다 렌더링이 2번 (입력 → 렌더링 → effect → setFullName → 렌더링 한 번 더)
  //      (StrictMode라 콘솔에는 ❌ 4줄 / ✅ 2줄씩 찍힌다. ❌가 2배)
  //   ② 맨 처음 화면에는 fullName이 빈 칸으로 그려졌다가 바뀐다.
  //   ③ state가 하나 더 늘어서 코드가 길어지고, 값이 어긋날 위험이 생긴다.

  console.log(`[BadFullName] 렌더링 : "${fullName}"`);

  return (
    <section style={{ background: "#fff3f3" }}>
      <h2>[순서08-❌] state + useEffect로 계산</h2>
      <input value={last} onChange={(e) => setLast(e.target.value)} size={4} />
      <input value={first} onChange={(e) => setFirst(e.target.value)} size={8} />
      <p>이름 : {fullName}</p>
    </section>
  );
}

function FullName() { // [순서08]
  const [last, setLast] = useState("홍");
  const [first, setFirst] = useState("길동");

  // ✅ 렌더링 중에 바로 계산
  const fullName = last + first;

  console.log(`[FullName] 렌더링 : "${fullName}"`);

  return (
    <section>
      <h2>[순서08] effect가 필요 없는 경우</h2>
      <input value={last} onChange={(e) => setLast(e.target.value)} size={4} />
      <input value={first} onChange={(e) => setFirst(e.target.value)} size={8} />
      <p>이름 : {fullName}</p>
    </section>
  );
}


/*
  =====================================================================
  App - ❌ 컴포넌트는 시연할 때만 주석 해제 → 확인 후 다시 주석
  =====================================================================
*/
export default function App() {
  return (
    <div>
      <h1>ch06. useEffect와 useRef</h1>

      {/* [순서01] */}
      <Basic />

      {/* [순서02] ❌는 Deps 컴포넌트 안의 주석 */}
      <Deps />

      {/* [순서03] ❌는 Clock 컴포넌트 안의 주석 */}
      <Cleanup />

      {/* [순서04] ❌1, ❌2는 무한 요청! 2~3초만 보고 다시 주석 */}
      {/* <BadUsers1 /> */}
      {/* <BadUsers2 /> */}
      {/* <BadUsers3 /> */}
      <Users />

      {/* [순서05] */}
      {/* <BadPosts1 /> */}
      {/* <BadPosts2 /> */}
      <Posts />

      {/* [순서06] */}
      {/* <BadFocus /> */}
      <Focus />

      {/* [순서07] */}
      <RefBox />
      <RenderCount />

      {/* [순서08] */}
      {/* <BadFullName /> */}
      <FullName />
    </div>
  );
}
