import { createSlice } from "@reduxjs/toolkit";

/*
  [순서03] createSlice - 기능 하나의 state + reducer + action을 한 번에

  createSlice({
    name: "counter",          ← action type 앞에 붙는 이름 ("counter/increase")
    initialState: ...,        ← 초기값
    reducers: { ... }         ← 상태 변경 함수들. 이름이 곧 action 이름이 된다.
  })

  ★ 불변성 걱정 없이 "직접 수정하는 것처럼" 써도 된다.
    state.value += 1;   ← RTK 안의 Immer 라이브러리가 몰래 복사본을 만들어 새 state로 바꿔 준다.
    (ch11 useReducer에서는 return {...state} 처럼 직접 복사해야 했다.)

  ※ 직접 수정하거나, 새 값을 return 하거나 둘 중 하나만 한다. (둘 다 하면 에러)
*/
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increase: (state) => {
      state.value += 1;
    },
    decrease: (state) => {
      state.value -= 1;
    },
    // [순서05] dispatch(addBy(10)) → action.payload 가 10
    addBy: (state, action) => {
      state.value += action.payload;
    },

    // ❌ 1. state 변수에 새 객체를 대입
    // reset: (state) => {
    //   state = { value: 0 };
    // },
    // → [초기화]를 눌러도 그대로다. state라는 "변수 이름"만 다른 객체를 가리키게 바뀌었을 뿐,
    //   실제 store의 state는 안 바뀐다. 통째로 바꿀 때는 return 한다.

    // ❌ 2. 직접 수정 + 새 값 return 을 같이 함
    // reset: (state) => {
    //   state.value = 0;
    //   return { value: 0 };
    // },
    // → 숫자가 0이 아닐 때 [초기화]를 누르면 초기화가 안 되고 콘솔 에러
    //   "[Immer] An immer producer returned a new value *and* modified its draft."
    //   둘 중 하나만 한다.

    // ✅ 새 값을 return 하는 방식
    reset: () => ({ value: 0 }),
  },
});

// action 생성 함수 : increase() → { type: "counter/increase" }
export const { increase, decrease, addBy, reset } = counterSlice.actions;
// store에 등록할 reducer
export default counterSlice.reducer;
