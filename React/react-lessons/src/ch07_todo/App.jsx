import { useEffect, useRef, useState } from "react";
import TodoHeader from "./components/TodoHeader.jsx";
import TodoEditor from "./components/TodoEditor.jsx";
import TodoList from "./components/TodoList.jsx";
import "./ch07.css";

/*
  ch07. 종합 실습 - 할 일 관리 앱 (리액트 기초 마무리)

  지금까지 배운 것을 하나의 앱으로 합친다.
  - 컴포넌트 분리, props (ch02)
  - 이벤트, state, 폼 (ch03)
  - 배열 state 추가 / 삭제 / 수정 (ch04)
  - state 끌어올리기 (ch05)
  - useEffect, useRef (ch06)

  [순서01] 화면 설계 - 어떤 컴포넌트로 나눌까?
  [순서02] 컴포넌트 만들기                      → components/TodoHeader.jsx
  [순서03] todos state는 어디에 둘까?            → App
  [순서04] 추가 (onCreate)                      → components/TodoEditor.jsx
  [순서05] 목록과 항목                          → components/TodoList.jsx, TodoItem.jsx
  [순서06] 완료 토글, 삭제 (onToggle, onDelete)
  [순서07] 검색과 필터                          → components/TodoList.jsx
  [순서08] localStorage에 저장 (useEffect)      → 12_web_storage 01 복습


  [순서01] 화면 설계

     App  (todos state, onCreate, onToggle, onDelete)
     ├── TodoHeader   ← remain (남은 개수)
     ├── TodoEditor   ← onCreate
     └── TodoList     ← todos, onToggle, onDelete   (검색어, 필터 state는 TodoList 안에)
         └── TodoItem ← todo, onToggle, onDelete

  [순서03] todos state는 어디에 둘까?
  - TodoHeader(개수), TodoEditor(추가), TodoList(표시)가 모두 todos를 사용한다.
  - 셋의 공통 부모는 App → App에 둔다. (ch05 state 끌어올리기)

  ❌ todos를 TodoList 안에 두면
     function TodoList() {
       const [todos, setTodos] = useState(SAMPLE);
       ...
     }
  → TodoHeader는 남은 개수를 셀 수 없고, TodoEditor는 추가할 방법이 없다.
    (형제 컴포넌트끼리는 state를 주고받을 수 없다 → 공통 부모로 끌어올린다)

  ※ 표시 규칙 (ch06과 같음)
    ❌ : 안 좋은 예제 (주석 처리) / ✅ : 최종 코드
    → ✅ 코드를 주석 처리하고 ❌ 코드를 풀어서 비교한다.
    ❌ 코드는 App.jsx와 components 폴더의 각 파일 안에 있다.
*/

const STORAGE_KEY = "react-todos";

const SAMPLE = [
  { id: 1, isDone: false, content: "React 공부하기", date: Date.now() },
  { id: 2, isDone: true, content: "빨래 널기", date: Date.now() },
  { id: 3, isDone: false, content: "노래 연습하기", date: Date.now() },
];

// [순서08] 저장된 값이 있으면 불러오고, 없으면 예시 데이터
function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : SAMPLE;
  } catch {
    return SAMPLE;
  }
}

export default function App() {
  // ❌ 1. 함수를 "호출"해서 넘김
  // const [todos, setTodos] = useState(loadTodos());
  // → 동작은 한다. 하지만 렌더링될 때마다 loadTodos()가 실행되어 localStorage를 계속 읽는다.
  //   (초기값은 처음 한 번만 쓰이고, 그 뒤로 읽은 값은 그냥 버려진다)

  // ❌ 2. 저장된 값을 안 불러오고 예시 데이터로 시작
  // const [todos, setTodos] = useState(SAMPLE);
  // → 새로고침하면 예시 데이터로 돌아간다.
  //   게다가 [순서08] useEffect가 예시 데이터를 바로 저장해서, 저장해 둔 할 일까지 지워진다!

  // ✅ useState(함수) : 초기값을 계산하는 함수를 넘기면 "처음 한 번만" 실행된다.
  const [todos, setTodos] = useState(loadTodos);

  // ❌ 3. id를 todos.length + 1 로 만들기
  // const newId = todos.length + 1;
  // → 삭제한 뒤 추가하면 id가 겹친다. (1, 2, 3 중 2 삭제 → 길이 2 → 새 id 3 → 3이 두 개)
  //   key 중복 경고 + 하나를 체크하면 같은 id인 항목이 같이 체크된다.

  // ❌ 4. id를 일반 변수로 만들기
  // let nextId = 4;
  // → 렌더링될 때마다 4로 돌아가서 id가 계속 겹친다. (ch06 [순서07] 일반 변수)

  // ✅ 다음 id : 화면에 보여 줄 값이 아니고, 렌더링돼도 유지돼야 하므로 useRef
  const idRef = useRef(Math.max(0, ...todos.map((t) => t.id)) + 1);

  // [순서04] 추가
  const onCreate = (content) => {
    const newTodo = {
      id: idRef.current,
      isDone: false,
      content,
      date: Date.now(),
    };
    idRef.current += 1;

    // ❌ 원본 배열에 push 하고 그대로 set
    // todos.unshift(newTodo);
    // setTodos(todos);
    // → 화면에 안 나타난다! 같은 배열(같은 주소)이라 React가 "안 바뀌었다"고 보고 다시 그리지 않는다.
    //   (localStorage에도 저장되지 않는다. useEffect [todos]도 "안 바뀜"으로 보기 때문)
    //   ※ 같은 이벤트에서 다른 state도 함께 바뀌면 우연히 다시 그려져서 "되는 것처럼" 보이기도 한다. 그래도 틀린 코드다.

    // ✅ 새 배열을 만들어서 set
    setTodos((prev) => [newTodo, ...prev]);
  };

  // [순서06] 완료 토글
  const onToggle = (id) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, isDone: !todo.isDone } : todo)));
  };

  // [순서06] 삭제
  const onDelete = (id) => {
    // ❌ splice로 원본에서 지우고 그대로 set
    // const index = todos.findIndex((todo) => todo.id === id);
    // todos.splice(index, 1);
    // setTodos(todos);
    // → 위 ❌ push와 같은 이유로 화면에서 안 지워진다.

    // ✅
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // [순서08] todos가 바뀔 때마다 localStorage에 저장

  // ❌ 추가 / 토글 / 삭제 함수마다 각각 저장
  // const onCreate = (content) => {
  //   ...
  //   setTodos([newTodo, ...todos]);
  //   localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  // };
  // → 한 박자 늦은 값이 저장된다. setTodos 직후의 todos는 아직 "바뀌기 전" 값이기 때문 (ch03 state는 다음 렌더링에 반영)
  //   새로고침하면 마지막에 추가한 할 일이 사라진다. 함수마다 같은 줄을 넣어야 해서 빠뜨리기도 쉽다.

  // ✅ todos가 바뀌면 한 곳에서 저장
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const remain = todos.filter((todo) => !todo.isDone).length;

  return (
    <div className="todo-app">
      <TodoHeader remain={remain} />
      <TodoEditor onCreate={onCreate} />
      <TodoList todos={todos} onToggle={onToggle} onDelete={onDelete} />
    </div>
  );
}
