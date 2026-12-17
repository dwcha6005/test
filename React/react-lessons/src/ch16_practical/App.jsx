import { useState } from "react";
import Modal from "./components/Modal.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import styles from "./Card.module.css";
import modalStyles from "./components/Modal.module.css";
import logo from "./assets/logo.svg";

/*
  ch16. 팀 프로젝트 준비 - 실무에서 바로 쓰는 것들

  [순서01] 프로젝트 폴더 구조                  → 프로젝트_구조_가이드.txt
  [순서02] 이미지 - src/assets vs public       → assets/, public/images/
  [순서03] CSS Modules                         → Card.module.css
  [순서04] 환경 변수 (.env)                    → react-lessons/.env
  [순서05] 모달 - createPortal                 → components/Modal.jsx
  [순서06] 페이지네이션
  [순서07] 에러 화면 - Error Boundary          → components/ErrorBoundary.jsx


  [순서01] 프로젝트 폴더 구조
  - 수업 자료는 챕터별로 모아 두었지만, 실제 프로젝트는 "역할"별로 나눈다.
  - 자세한 내용은 같은 폴더의 프로젝트_구조_가이드.txt

  ※ 표시 규칙 (ch06과 같음)
    ❌ : 안 좋은 예제 (주석 처리) / ✅ : 최종 코드
    - 짧은 ❌ : 같은 자리에 주석. ✅ 코드를 주석 처리하고 ❌ 코드를 풀어서 비교
    - 긴 ❌   : BadModal 처럼 컴포넌트를 따로 만들었다. 해당 순서의 컴포넌트 안에서 주석 해제
*/


/*
  [순서02] 이미지 넣는 두 가지 방법

  1) src/assets 에 두고 import  ← 컴포넌트에서 쓰는 이미지는 대부분 이 방법
       import logo from "./assets/logo.svg";
       <img src={logo} />
     - 파일이 없거나 경로가 틀리면 바로 에러가 나서 실수를 빨리 찾는다.
     - 빌드할 때 파일 이름에 해시가 붙는다. (logo-a1b2c3.svg → 바뀌면 캐시 문제 없음)

  2) public 폴더에 두고 "/" 로 시작하는 경로  ← import 하지 않는다
       <img src="/images/banner.svg" />
     - 파일 이름 그대로 복사된다. (favicon, robots.txt, 이름이 바뀌면 안 되는 파일)
     - 경로가 틀려도 에러 없이 이미지가 안 보일 뿐이다.

  주의 : <img src="./assets/logo.svg" /> 처럼 문자열로 src 폴더 경로를 쓰면 안 보인다.
*/
function ImageDemo() { // [순서02]
  return (
    <section>
      <h2>[순서02] 이미지</h2>
      <p>1) import 한 이미지 (src/ch16_practical/assets/logo.svg)</p>
      {/* ❌ src 폴더 경로를 문자열로 쓰기
          <img src="./assets/logo.svg" alt="쇼핑몰 로고" />
          → 이미지가 안 보인다. (엑스박스) 개발 서버는 src 폴더 파일을 주소로 바로 내주지 않는다.
            src 안의 이미지는 import 하고, 주소로 쓰고 싶으면 public 폴더에 둔다. */}
      <img src={logo} alt="쇼핑몰 로고" />
      <p>2) public 폴더 이미지 (react-lessons/public/images/banner.svg)</p>
      <img src="/images/banner.svg" alt="배너" style={{ maxWidth: "100%" }} />
    </section>
  );
}


/*
  [순서03] CSS Modules

  - 파일 이름을 "이름.module.css" 로 만들면 Vite가 클래스 이름을 자동으로 고유하게 바꿔 준다.
    .card → card_x7f2a 같은 이름 → 다른 파일의 .card와 충돌하지 않는다.
  - 설치할 것이 없다. (Vite 기본 기능)
  - CSS는 평소처럼 쓰고, JS에서는 객체처럼 꺼내 쓴다.
      import styles from "./Card.module.css";
      <div className={styles.card}>
  - 클래스 여러 개 : className={`${styles.card} ${styles.soldOut}`}
  - 클래스 이름은 camelCase 추천 (sold-out 이면 styles["sold-out"] 으로 써야 해서 불편)

  ch09 styled-components와 비교
  - CSS 파일을 따로 쓰는 익숙한 방식 그대로라 배우기 쉽다.
  - state에 따른 스타일 변경은 "클래스를 붙였다 뗐다" 하는 방식 (09_DOM classList와 같은 생각)
*/
// ❌ 1. CSS Module인데 클래스 이름을 문자열로 쓰기
//    <div className="card">
//    → 스타일이 안 들어간다. 실제 클래스 이름은 _card_x7f2a 처럼 바뀌어 있어서 "card"와 다르다.
//
// ❌ 2. 하이픈(-)이 들어간 클래스를 점으로 꺼내기
//    CSS : .sold-out { ... }   JS : styles.sold-out
//    → JS는 "styles.sold 빼기 out" 으로 읽어서 "out is not defined" 에러. styles["sold-out"] 으로 써야 한다.
//      그래서 CSS 클래스 이름은 soldOut 처럼 camelCase를 추천한다.

// ✅
function CssModuleDemo() { // [순서03]
  const items = [
    { id: 1, name: "텀블러", soldOut: false },
    { id: 2, name: "머그컵", soldOut: true },
  ];

  return (
    <section>
      <h2>[순서03] CSS Modules</h2>
      <div style={{ display: "flex", gap: 12 }}>
        {items.map((item) => (
          <div key={item.id} className={item.soldOut ? `${styles.card} ${styles.soldOut}` : styles.card}>
            <p className={styles.title}>{item.name}</p>
            {item.soldOut ? "품절" : "구매 가능"}
          </div>
        ))}
      </div>
      <p style={{ color: "gray" }}>→ 개발자 도구 Elements에서 클래스 이름이 어떻게 바뀌었는지 확인</p>
    </section>
  );
}


/*
  [순서04] 환경 변수 (.env)

  - 프로젝트 맨 위(package.json 옆)에 .env 파일을 만든다.
      VITE_API_URL=https://jsonplaceholder.typicode.com
  - 코드에서는 import.meta.env.VITE_API_URL 로 읽는다.
  - VITE_ 로 시작하는 이름만 읽을 수 있다. (실수로 비밀 값이 화면 코드에 들어가지 않게)
  - .env 를 고치면 개발 서버를 다시 켜야 반영된다.

  왜 쓸까?
  - API 주소처럼 "개발할 때"와 "배포할 때" 달라지는 값을 코드 밖으로 뺀다.
  - 팀원마다 다른 값을 쓸 수 있다. (.env.local 은 내 컴퓨터에서만)

  주의!
  - 화면 코드에 들어간 값은 브라우저에서 누구나 볼 수 있다. 비밀키는 절대 넣지 않는다.
  - 기본으로 들어 있는 값 : import.meta.env.MODE ("development" / "production"), DEV, PROD
*/
// ❌ 1. 예전 Create React App 방식
//    process.env.REACT_APP_API_URL
//    → "process is not defined" 에러로 화면이 깨진다. Vite는 import.meta.env 를 쓴다.
//
// ❌ 2. VITE_ 없이 이름 짓기
//    .env : API_URL=https://...    코드 : import.meta.env.API_URL
//    → undefined. VITE_ 로 시작하는 이름만 화면 코드에 들어온다.

// ✅
function EnvDemo() { // [순서04]
  return (
    <section>
      <h2>[순서04] 환경 변수</h2>
      <ul>
        <li>VITE_APP_TITLE : {import.meta.env.VITE_APP_TITLE ?? "(없음 - .env 파일을 확인하세요)"}</li>
        <li>VITE_API_URL : {import.meta.env.VITE_API_URL ?? "(없음)"}</li>
        <li>MODE : {import.meta.env.MODE}</li>
        <li>개발 모드인가? {import.meta.env.DEV ? "예" : "아니오"}</li>
      </ul>
    </section>
  );
}


// [순서05] 모달

// ❌ createPortal 없이 그 자리에 그리는 모달 (components/Modal.jsx에서 createPortal만 뺀 것)
function BadModal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div className={modalStyles.backdrop} onClick={onClose}>
      <div className={modalStyles.box} onClick={(e) => e.stopPropagation()}>
        {title && <h3 className={modalStyles.title}>{title}</h3>}
        {children}
      </div>
    </div>
  );
}
// → 아래 ModalDemo 영역(높이 90px) 안에 갇혀서 모달이 잘리고, 화면 전체를 덮지 못한다.
//   Elements 탭에서 보면 모달 HTML이 section 안쪽에 들어 있다.

function ModalDemo() { // [순서05]
  const [open, setOpen] = useState(false);

  /*
    이 section에는 overflow: hidden + transform 을 일부러 넣었다.
    실무에서 카드, 슬라이더, 애니메이션 영역에 흔히 들어가는 스타일인데,
    이 안에 있는 요소는 position: fixed 여도 이 영역 기준으로 갇힌다. → 모달이 잘리는 원인
  */
  return (
    <section style={{ overflow: "hidden", height: 90, border: "2px dashed #aaa", transform: "translateZ(0)" }}>
      <h2>[순서05] 모달 (createPortal)</h2>
      <button onClick={() => setOpen(true)}>모달 열기</button>
      <span style={{ color: "gray" }}> ← 이 영역은 overflow: hidden + transform 인데도 모달이 잘리지 않는다</span>

      {/* ❌ 아래 ✅ Modal을 주석 처리하고 이 줄을 풀어서 비교
      <BadModal open={open} title="알림" onClose={() => setOpen(false)}>
        <p>포털 없이 그린 모달 - 영역 안에 갇혀서 잘린다</p>
        <button onClick={() => setOpen(false)}>닫기</button>
      </BadModal> */}

      {/* ✅ createPortal로 body 바로 아래에 그린다 */}
      <Modal open={open} title="알림" onClose={() => setOpen(false)}>
        <p>Esc 키나 바깥(어두운 부분)을 눌러도 닫힙니다.</p>
        <button onClick={() => setOpen(false)}>닫기</button>
      </Modal>
    </section>
  );
}


/*
  [순서06] 페이지네이션 (프론트에서 나누기)

  전체 목록에서 현재 페이지에 보여 줄 부분만 slice 한다.
    시작 위치 = (현재 페이지 - 1) × 페이지당 개수
    전체 페이지 수 = Math.ceil(전체 개수 / 페이지당 개수)

  ※ 데이터가 아주 많으면 서버에 "3페이지 주세요"라고 요청한다. (?_page=3&_limit=5) 계산 원리는 같다.
*/
const posts = Array.from({ length: 23 }, (_, i) => ({ id: i + 1, title: `게시글 ${i + 1}번` }));
const PAGE_SIZE = 5;

function PaginationDemo() { // [순서06]
  const [page, setPage] = useState(1);

  // ❌ 1. Math.floor로 페이지 수 계산
  // const totalPages = Math.floor(posts.length / PAGE_SIZE);
  // → 23개 / 5 = 4.6 → 4페이지. 21~23번 글은 볼 방법이 없다. 남는 글도 한 페이지가 필요하다 → Math.ceil

  // ❌ 2. 시작 위치를 page × 개수로
  // const start = page * PAGE_SIZE;
  // → 1페이지가 6~10번부터 나오고, 1~5번 글은 사라진다. 페이지는 1부터 세지만 배열은 0부터 센다 → (page - 1)

  // ✅
  const totalPages = Math.ceil(posts.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const current = posts.slice(start, start + PAGE_SIZE);

  return (
    <section>
      <h2>[순서06] 페이지네이션</h2>
      <ul>
        {current.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        이전
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
        <button key={num} onClick={() => setPage(num)} style={{ fontWeight: num === page ? "bold" : "normal" }}>
          {num}
        </button>
      ))}
      <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
        다음
      </button>
      <p>
        {page} / {totalPages} 페이지 (전체 {posts.length}개)
      </p>
    </section>
  );
}


// [순서07] 에러 화면
function BuggyCounter() {
  const [count, setCount] = useState(0);
  if (count === 3) {
    throw new Error("count가 3이 되면 일부러 에러를 낸다");
  }
  return <button onClick={() => setCount(count + 1)}>클릭 {count} (3이 되면 에러)</button>;
}

function ErrorDemo() { // [순서07]
  return (
    <section>
      <h2>[순서07] Error Boundary</h2>

      {/* ❌ 1. ErrorBoundary 없이
          <BuggyCounter />
          → 3번 누르면 이 부분만이 아니라 화면 "전체"가 하얗게 된다.

          ❌ 2. 이벤트 함수 안에서 난 에러
          <ErrorBoundary>
            <button onClick={() => { throw new Error("클릭 에러"); }}>클릭</button>
          </ErrorBoundary>
          → ErrorBoundary가 잡지 못한다. 대체 화면이 안 나오고 콘솔에만 에러가 찍힌다.
            이벤트 함수, fetch 에러는 try / catch 나 .catch() 로 직접 처리한다. */}

      {/* ✅ */}
      <ErrorBoundary>
        <BuggyCounter />
      </ErrorBoundary>
      <p>이 문장은 위에서 에러가 나도 그대로 보인다.</p>
    </section>
  );
}


export default function App() {
  return (
    <div>
      <h1>ch16. 팀 프로젝트 준비</h1>
      <ImageDemo />
      <CssModuleDemo />
      <EnvDemo />
      <ModalDemo />
      <PaginationDemo />
      <ErrorDemo />
    </div>
  );
}
