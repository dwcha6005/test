import { createSlice } from "@reduxjs/toolkit";

/*
  [순서06] 할 일 slice

  ch07(useState) → ch10(Context) → ch11(useReducer)에서 만든 할 일 기능이
  Redux에서는 이렇게 된다. 배열을 push, splice로 바로 바꿔도 된다. (Immer)

  prepare : action을 만들 때 payload를 가공하는 곳
  - id, 날짜처럼 "매번 달라지는 값"은 reducer 안이 아니라 여기서 만든다. (reducer는 순수 함수, ch11 [순서04])
*/
let nextId = 3;

// ❌ id를 reducer 안에서 만들기
// addTodo: (state, action) => {
//   state.unshift({ id: nextId++, isDone: false, content: action.payload });
// },
// → 지금은 동작한다. 하지만 reducer가 순수 함수가 아니게 된다. (같은 action을 다시 실행하면 결과가 달라짐)
//   DevTools에서 action을 되돌렸다 다시 실행하면 id가 달라진다. → prepare에서 만든다. (ch11 [순서04])

const todoSlice = createSlice({
  name: "todos",
  initialState: [
    { id: 1, isDone: false, content: "Redux Toolkit 배우기" },
    { id: 2, isDone: true, content: "useReducer 복습" },
  ],
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.unshift(action.payload);
      },
      prepare: (content) => ({
        payload: { id: nextId++, isDone: false, content },
      }),
    },
    // ❌ ch11처럼 map을 쓰고 return을 빠뜨림
    // toggleTodo: (state, action) => {
    //   state.map((t) => (t.id === action.payload ? { ...t, isDone: !t.isDone } : t));
    // },
    // → 체크해도 안 바뀐다. map은 "새 배열"을 만들 뿐이라 그걸 return 하지 않으면 버려진다.
    //   map / filter 처럼 새 배열을 만드는 방식이면 return, 직접 수정하는 방식이면 return 없이

    // ✅ 직접 수정 (Immer)
    toggleTodo: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.isDone = !todo.isDone;
    },

    // ❌ filter 결과를 return 하지 않음
    // deleteTodo: (state, action) => {
    //   state.filter((t) => t.id !== action.payload);
    // },
    // → 삭제를 눌러도 안 지워진다. (위 map과 같은 이유) → return state.filter(...) 로 고치거나 splice

    // ✅
    deleteTodo: (state, action) => {
      const index = state.findIndex((t) => t.id === action.payload);
      if (index !== -1) state.splice(index, 1);
    },
  },
});

export const { addTodo, toggleTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
