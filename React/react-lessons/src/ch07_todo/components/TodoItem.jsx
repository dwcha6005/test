/*
  [순서05] 항목 하나 - TodoItem

  - 데이터(todo)와 함수(onToggle, onDelete)를 props로 받는다.
  - 자신의 id를 넣어서 부모의 함수를 호출한다.
*/
export default function TodoItem({ todo, onToggle, onDelete }) {
  // ❌ 1. 함수를 "호출"해서 넘김
  // <button onClick={onDelete(todo.id)}>삭제</button>
  // → 클릭하지 않았는데 화면이 그려지는 순간 onDelete가 실행되어 할 일이 전부 지워진다!
  //   콘솔 : "Cannot update a component while rendering a different component"
  //   onClick에는 "나중에 실행할 함수"를 넘겨야 한다. → () => onDelete(todo.id)

  // ❌ 2. id 없이 함수만 넘김
  // <input type="checkbox" checked={todo.isDone} onChange={onToggle} />
  // → onToggle(이벤트 객체)가 실행된다. id 자리에 이벤트가 들어가서 아무 항목도 체크되지 않는다.

  // ✅
  return (
    <li className={todo.isDone ? "todo-item done" : "todo-item"}>
      <input type="checkbox" checked={todo.isDone} onChange={() => onToggle(todo.id)} />
      <span className="content">{todo.content}</span>
      <span className="date">{new Date(todo.date).toLocaleDateString()}</span>
      <button onClick={() => onDelete(todo.id)}>삭제</button>
    </li>
  );
}
