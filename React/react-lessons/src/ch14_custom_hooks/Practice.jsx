import { useEffect, useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage.js";

/*
  ch14 실습 - 커스텀 훅 만들기

  < 문제 1. useCounter > [기초]
  ① const { count, increase, decrease, reset } = useCounter(초기값, { min, max }) 를 만드시오.
  ② count는 min보다 작아지거나 max보다 커지지 않게 하시오.
  ③ 장바구니 수량(1 ~ 10)과 별점(0 ~ 5) 두 곳에서 같은 훅을 사용해 보시오.

  < 문제 2. useTitle > [기초]
  ① useTitle("제목") 을 호출하면 브라우저 탭 제목이 바뀌게 하시오. (document.title, useEffect)
  ② 입력창에 입력한 글자가 탭 제목에 실시간으로 반영되게 하시오.

  < 문제 3. useForm > [응용]
  ① const { values, handleChange, reset } = useForm({ name: "", email: "", agree: false }) 를 만드시오.
  ② 입력창(name 속성)과 체크박스 모두 handleChange 하나로 처리하시오. (ch11 실습 2번과 같은 원리)
  ③ 회원가입 폼에 적용하고, 제출하면 values를 화면에 보여 준 뒤 reset 하시오.

  < 문제 4. useWindowWidth > [심화]
  ① 브라우저 창의 가로 길이(window.innerWidth)를 돌려주는 훅을 만드시오.
  ② 창 크기를 바꾸면 값이 바뀌어야 한다. (resize 이벤트)
  ③ 컴포넌트가 사라질 때 이벤트를 제거하시오. (useEffect 정리 함수)
  ④ 768px 미만이면 "모바일 화면", 이상이면 "PC 화면"을 표시하시오.

  < 문제 5. 최근 본 상품 > [심화]
  ① 수업의 useLocalStorage를 이용해 "최근 본 상품" 목록을 만드시오.
  ② 상품을 클릭하면 목록 맨 앞에 추가하고, 이미 있으면 맨 앞으로 옮기시오.
  ③ 최대 3개까지만 저장하시오.
*/


/* ※ 표시 규칙 : ❌ 학생들이 자주 쓰는 틀린 답 (주석) / ✅ 정답 */

// < 문제 1 >
function useCounter(initialValue = 0, { min = -Infinity, max = Infinity } = {}) {
  const [count, setCount] = useState(initialValue);

  const increase = () => setCount((prev) => Math.min(prev + 1, max));
  const decrease = () => setCount((prev) => Math.max(prev - 1, min));

  // ❌ const reset = () => setCount(0);
  // → 수량(초기값 1, 최소 1)을 초기화하면 0개가 된다. 훅을 쓰는 쪽이 준 초기값으로 돌아가야 한다.
  const reset = () => setCount(initialValue);

  return { count, increase, decrease, reset };
}

function CounterPractice() {
  const qty = useCounter(1, { min: 1, max: 10 });
  const star = useCounter(0, { min: 0, max: 5 });

  return (
    <section>
      <h3>문제 1. useCounter</h3>
      <p>
        수량 : <button onClick={qty.decrease}>-</button> {qty.count} <button onClick={qty.increase}>+</button>
        <button onClick={qty.reset}>초기화</button>
      </p>
      <p>
        별점 : <button onClick={star.decrease}>-</button> {"★".repeat(star.count) + "☆".repeat(5 - star.count)}{" "}
        <button onClick={star.increase}>+</button>
      </p>
    </section>
  );
}


// < 문제 2 >
function useTitle(title) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;
    // ❌ return을 빼면 → 이 컴포넌트가 화면에서 사라져도 탭 제목이 그대로 남는다.
    return () => {
      document.title = prevTitle; // 컴포넌트가 사라지면 원래 제목으로
    };
  }, [title]);
}

function TitlePractice() {
  const [text, setText] = useState("ch14 실습");
  useTitle(text || "제목 없음");

  return (
    <section>
      <h3>문제 2. useTitle</h3>
      <input value={text} onChange={(e) => setText(e.target.value)} /> ← 브라우저 탭 제목을 확인
    </section>
  );
}


// < 문제 3 >
function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    // ❌ { ...prev, name: value }  → 어느 칸에 입력해도 name 칸만 바뀐다. (ch11 실습 문제 2와 같은 실수)
    setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const reset = () => setValues(initialValues);

  return { values, handleChange, reset };
}

function FormPractice() {
  const { values, handleChange, reset } = useForm({ name: "", email: "", agree: false });
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(values);
    reset();
  };

  return (
    <section>
      <h3>문제 3. useForm</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" value={values.name} onChange={handleChange} placeholder="이름" />
        <input name="email" value={values.email} onChange={handleChange} placeholder="이메일" />
        <label>
          <input type="checkbox" name="agree" checked={values.agree} onChange={handleChange} /> 약관 동의
        </label>
        <button type="submit">가입</button>
      </form>
      {submitted && <pre>{JSON.stringify(submitted, null, 2)}</pre>}
    </section>
  );
}


// < 문제 4 >
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    // ❌ return을 빼면 → 화면에서 사라져도 resize 이벤트가 계속 남아 있다.
    //   보였다 숨겼다 할 때마다 이벤트가 쌓인다. (StrictMode에서는 처음부터 2개)
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}

function WidthPractice() {
  const width = useWindowWidth();
  return (
    <section>
      <h3>문제 4. useWindowWidth</h3>
      <p>
        가로 {width}px → {width < 768 ? "모바일 화면" : "PC 화면"}
      </p>
    </section>
  );
}


// < 문제 5 >
const products = ["무선 이어폰", "기계식 키보드", "게이밍 마우스", "모니터 받침대", "USB 허브"];

function RecentPractice() {
  const [recent, setRecent] = useLocalStorage("ch14-recent", []);

  const view = (name) => {
    // ❌ setRecent((prev) => [name, ...prev].slice(0, 3));
    // → 같은 상품을 여러 번 누르면 "키보드 → 키보드 → 키보드" 처럼 중복으로 쌓인다.
    setRecent((prev) => [name, ...prev.filter((item) => item !== name)].slice(0, 3));
  };

  return (
    <section>
      <h3>문제 5. 최근 본 상품</h3>
      {products.map((name) => (
        <button key={name} onClick={() => view(name)}>
          {name}
        </button>
      ))}
      <p>최근 본 상품 : {recent.length === 0 ? "없음" : recent.join(" → ")}</p>
    </section>
  );
}


export default function Practice() {
  return (
    <div>
      <h1>ch14 실습 정답</h1>
      <CounterPractice />
      <TitlePractice />
      <FormPractice />
      <WidthPractice />
      <RecentPractice />
    </div>
  );
}
