import { useState } from "react";
import useInput from "./hooks/useInput.js";
import useToggle from "./hooks/useToggle.js";
import useLocalStorage from "./hooks/useLocalStorage.js";
import useFetch from "./hooks/useFetch.js";
import useDebounce from "./hooks/useDebounce.js";

/*
  ch14. 커스텀 훅 (Custom Hook)

  [순서01] 커스텀 훅이란? 규칙
  [순서02] useInput        - 입력창 value / onChange 묶기        → hooks/useInput.js
  [순서03] useToggle       - 열기 / 닫기                          → hooks/useToggle.js
  [순서04] useLocalStorage - 저장되는 state                       → hooks/useLocalStorage.js
  [순서05] useFetch        - 데이터 불러오기                       → hooks/useFetch.js
  [순서06] useDebounce     - 입력이 멈추면 반영                    → hooks/useDebounce.js
  [순서07] 같은 훅을 써도 state는 따로따로
  [순서08] 언제 훅으로 빼면 좋을까? 폴더 정리


  [순서01] 커스텀 훅이란?

  - useState, useEffect 같은 훅을 조합해서 만든 "나만의 훅"
  - 여러 컴포넌트에서 똑같이 반복되는 "state + 동작" 코드를 함수 하나로 뺀 것
  - 화면(JSX)은 돌려주지 않고, 값과 함수만 돌려준다. (컴포넌트와의 차이)

  이미 만들어 본 커스텀 훅
  - ch10 useTheme(), ch13 useAuth() → useContext를 감싼 커스텀 훅

  규칙
  1) 이름은 반드시 use로 시작한다. (useInput O, getInput X)
     → React와 개발 도구가 "훅이구나" 하고 규칙 검사를 해 준다.
  2) 컴포넌트나 다른 훅의 "맨 위"에서만 호출한다.
     if, for, 일반 함수 안에서 호출하면 안 된다. (useState 규칙과 같다)
  3) 보통 hooks 폴더에 파일 하나에 훅 하나로 만든다.

  ※ 표시 규칙 (ch06과 같음)
    ❌ : 안 좋은 예제 (주석 처리) / ✅ : 최종 코드
    - 짧은 ❌ : 같은 자리에 주석. ✅ 코드를 주석 처리하고 ❌ 코드를 풀어서 비교
    - 긴 ❌   : BadRules 처럼 컴포넌트를 따로 만들었다. 맨 아래 App에서 주석 해제
    ❌ 코드는 App.jsx와 hooks 폴더의 각 파일 안에 있다.
*/


/*
  ❌ [순서01] 훅 규칙 어기기 (App에서 <BadRules /> 주석 해제)
*/
function BadRules() {
  const [show, setShow] = useState(false);

  // ❌ 1. if 안에서 훅 호출
  if (show) {
    const extra = useInput("");
    console.log(extra.value);
  }
  // → [보이기]를 누르는 순간 화면이 깨진다.
  //   "Rendered more hooks than during the previous render."
  //   React는 훅을 "호출된 순서"로 구분하는데, 조건에 따라 개수가 달라지면 순서가 어긋난다.

  // ❌ 2. 이벤트 함수 안에서 훅 호출
  const handleClick = () => {
    const name = useInput("");
    console.log(name.value);
  };
  // → [이벤트 안에서 호출]을 누르면 "Invalid hook call. Hooks can only be called inside of the body of a function component."
  //   훅은 컴포넌트(또는 다른 훅)의 "맨 위"에서만 호출한다.

  return (
    <section style={{ background: "#fff3f3" }}>
      <h2>[순서01-❌] 훅 규칙 어기기</h2>
      <button onClick={() => setShow(true)}>보이기 (if 안의 훅)</button>
      <button onClick={handleClick}>이벤트 안에서 호출</button>
    </section>
  );
}


// [순서02] useInput

// ❌ (비교) 훅 없이 입력창마다 따로 만들기 (ch03 [순서04])
// const [name, setName] = useState("");
// const [email, setEmail] = useState("");
// <input value={name} onChange={(e) => setName(e.target.value)} />
// <input value={email} onChange={(e) => setEmail(e.target.value)} />
// 제출 후 : setName(""); setEmail("");
// → 동작은 한다. 입력창이 10개면 같은 코드가 10번 반복된다.

// ✅
function InputDemo() { // [순서02]
  const name = useInput("");
  const email = useInput("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`${name.value} / ${email.value}`);
    name.reset();
    email.reset();
  };

  return (
    <section>
      <h2>[순서02] useInput</h2>
      <form onSubmit={handleSubmit}>
        <input {...name.bind} placeholder="이름" />
        <input {...email.bind} placeholder="이메일" />
        <button type="submit">제출</button>
      </form>
      <p>
        입력 중 : {name.value} / {email.value}
      </p>
      {/* 비교 : 훅이 없으면 입력창마다 useState + onChange 를 각각 써야 한다 (ch03 [순서04]) */}
    </section>
  );
}


// [순서03] useToggle
function ToggleDemo() { // [순서03]
  const [isOpen, toggleOpen] = useToggle(false);
  const [isDark, toggleDark] = useToggle(false);

  return (
    <section style={{ background: isDark ? "#333" : "white", color: isDark ? "white" : "black" }}>
      <h2>[순서03] useToggle</h2>
      <button onClick={toggleOpen}>{isOpen ? "닫기" : "자세히 보기"}</button>
      <button onClick={toggleDark}>다크 모드 {isDark ? "끄기" : "켜기"}</button>
      {isOpen && <p>숨겨져 있던 내용입니다.</p>}
    </section>
  );
}


// [순서04] useLocalStorage
function LocalStorageDemo() { // [순서04]
  const [nickname, setNickname] = useLocalStorage("ch14-nickname", "");
  const [fontSize, setFontSize] = useLocalStorage("ch14-fontSize", 16);

  return (
    <section>
      <h2>[순서04] useLocalStorage</h2>
      <input value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder="닉네임" />
      <button onClick={() => setFontSize(fontSize - 2)}>A-</button>
      <button onClick={() => setFontSize(fontSize + 2)}>A+</button>
      <p style={{ fontSize }}>안녕하세요, {nickname || "손님"}님 (새로고침해도 유지)</p>
    </section>
  );
}


// [순서05] useFetch
function FetchDemo() { // [순서05]
  const [userId, setUserId] = useState(1);
  const { data, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

  return (
    <section>
      <h2>[순서05] useFetch</h2>
      <select value={userId} onChange={(e) => setUserId(Number(e.target.value))}>
        {[1, 2, 3, 4, 5].map((id) => (
          <option key={id} value={id}>
            회원 {id}
          </option>
        ))}
      </select>
      {loading && <p>불러오는 중...</p>}
      {error && <p style={{ color: "crimson" }}>에러 : {error}</p>}
      {data && !loading && (
        <p>
          {data.name} / {data.email}
        </p>
      )}
    </section>
  );
}


// [순서06] useDebounce
function DebounceDemo() { // [순서06]
  const [keyword, setKeyword] = useState("");
  const debounced = useDebounce(keyword, 500);

  // 검색어가 있을 때만 요청 (url이 빈 문자열이면 useFetch가 요청하지 않는다)
  const url = debounced ? `https://dummyjson.com/products/search?q=${debounced}&limit=5&select=title` : "";
  const { data, loading } = useFetch(url);

  return (
    <section>
      <h2>[순서06] useDebounce</h2>
      <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="상품 검색 (영어, 예: phone)" />
      <p style={{ color: "gray" }}>
        입력값 : {keyword} / 0.5초 뒤 반영 : {debounced}
      </p>
      {debounced && loading && <p>검색 중...</p>}
      {debounced && data && !loading && (
        <ul>
          {data.products.map((p) => (
            <li key={p.id}>{p.title}</li>
          ))}
        </ul>
      )}
    </section>
  );
}


/*
  [순서07] 같은 훅을 써도 state는 따로따로

  - 커스텀 훅은 "코드"를 재사용하는 것이지 "값"을 공유하는 것이 아니다.
  - 아래 두 버튼은 같은 useToggle을 쓰지만 서로 영향을 주지 않는다.
  - 여러 컴포넌트가 "같은 값"을 함께 보려면 → state 끌어올리기(ch05), Context(ch10), Redux(ch12)
*/
function LikeButton() {
  const [liked, toggle] = useToggle(false);
  return <button onClick={toggle}>{liked ? "♥" : "♡"}</button>;
}

function SeparateDemo() { // [순서07]
  return (
    <section>
      <h2>[순서07] 같은 훅, 다른 state</h2>
      게시글 A <LikeButton /> / 게시글 B <LikeButton />
    </section>
  );
}


/*
  [순서08] 언제 훅으로 빼면 좋을까?

  - 같은 useState + useEffect 묶음을 두 번 이상 복사하고 있을 때
  - 컴포넌트가 길어져서 "화면 코드"와 "동작 코드"를 나누고 싶을 때
  - 팀 프로젝트 : 공통 훅은 src/hooks 폴더에 두고 팀원이 함께 쓴다.

  주의
  - 한 번만 쓰는 코드를 억지로 훅으로 만들 필요는 없다.
  - JSX를 돌려줘야 하면 훅이 아니라 컴포넌트로 만든다.
*/

export default function App() {
  return (
    <div>
      <h1>ch14. 커스텀 훅</h1>
      {/* <BadRules /> */}
      <InputDemo />
      <ToggleDemo />
      <LocalStorageDemo />
      <FetchDemo />
      <DebounceDemo />
      <SeparateDemo />
    </div>
  );
}
