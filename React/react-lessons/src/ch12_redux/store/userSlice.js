import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

/*
  [순서07] 비동기 처리 - createAsyncThunk

  reducer는 순수 함수라서 fetch를 할 수 없다.
  → createAsyncThunk로 "비동기 작업 + 결과에 따른 action 3개"를 자동으로 만든다.

     dispatch(fetchUsers())
        ├─ 시작       → "users/fetch/pending"
        ├─ 성공       → "users/fetch/fulfilled"  (payload = return 값)
        └─ 실패(throw) → "users/fetch/rejected"   (error.message)

  이 세 action은 slice의 extraReducers에서 처리한다.
  (ch11 실습 문제 3의 FETCH_START / SUCCESS / ERROR 를 자동으로 만들어 주는 것)
*/
// ❌ reducers 안에서 fetch
// reducers: {
//   loadUsers: async (state) => {
//     const res = await fetch(...);
//     state.list = await res.json();
//   },
// },
// → 목록이 안 들어온다. reducer는 바로 새 state를 돌려줘야 하는데, async 함수는 Promise를 돌려준다.
//   비동기 작업은 reducer 밖(createAsyncThunk)에서 하고, 결과만 reducer로 보낸다.

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  // ❌ 아래 if 줄을 빼면 → 404여도 fulfilled로 처리된다. list에 { }가 들어가서 list.map 에러로 화면이 깨진다. (ch06 [순서04])
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
});

const userSlice = createSlice({
  name: "users",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        // ❌ state.error = action.payload;
        // → 에러 메시지가 안 나온다. throw한 에러는 payload가 아니라 action.error에 담긴다.
        state.error = action.error.message;
      });
  },
});

export default userSlice.reducer;
