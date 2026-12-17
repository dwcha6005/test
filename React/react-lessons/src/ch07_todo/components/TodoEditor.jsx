import { useRef, useState } from "react";

/*
  [순서04] 할 일 추가 - TodoEditor

  - 입력값은 이 컴포넌트 안에서만 쓰므로 state를 여기에 둔다. (끌어올릴 필요 없음)
  - 추가할 때는 부모(App)가 내려준 onCreate 함수를 호출한다. (ch05 이벤트는 위로)
  - 빈 값이면 useRef로 입력창에 포커스 (ch06 [순서06])
*/
export default function TodoEditor({ onCreate }) {
  // ❌ 입력값 state를 App에 두고 props로 내려받기
  // export default function TodoEditor({ content, setContent, onCreate }) { ... }
  // → 동작은 한다. 하지만 글자 하나 칠 때마다 App 전체(Header, List 포함)가 다시 렌더링되고,
  //   App에 이 컴포넌트에서만 쓰는 값이 쌓인다. 여기서만 쓰는 값은 여기에 둔다.

  // ✅
  const [content, setContent] = useState("");
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // ❌ e.preventDefault()를 빼면
    // → Enter를 누르는 순간 form이 제출되어 페이지가 새로고침된다. (10_event 04)

    if (content.trim() === "") {
      inputRef.current.focus();
      return;
    }

    onCreate(content.trim());

    // ❌ ref로 입력창 비우기
    // inputRef.current.value = "";
    // → 입력창이 안 비워진다. content state가 그대로라서 React가 다시 채운다. (ch06 [순서06])

    // ✅
    setContent("");
  };

  return (
    <form className="todo-editor" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="새로운 할 일을 입력하세요"
      />
      <button type="submit">추가</button>
    </form>
  );
}
