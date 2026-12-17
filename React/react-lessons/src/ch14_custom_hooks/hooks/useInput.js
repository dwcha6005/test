import { useState } from "react";

/*
  [순서02] useInput - 입력창 하나에 필요한 value, onChange를 한 번에

  const name = useInput("");
  <input {...name.bind} />      ← value와 onChange가 한꺼번에 들어간다 (ch02 스프레드)
  name.value                     ← 현재 값
  name.reset()                   ← 비우기
*/
export default function useInput(initialValue = "") {
  const [value, setValue] = useState(initialValue);

  const onChange = (e) => setValue(e.target.value);
  const reset = () => setValue(initialValue);

  // ❌ 모두 한 객체에 담아서 <input {...name} /> 으로 펼치기
  // return { value, onChange, setValue, reset };
  // → reset, setValue까지 <input>에 속성으로 들어간다.
  //   콘솔 에러 "React does not recognize the `setValue` prop on a DOM element"
  //             "Invalid value for prop `reset` on <input> tag"
  //   → input에 넣을 것(value, onChange)만 bind로 따로 묶는다.

  // ✅
  return { value, setValue, reset, bind: { value, onChange } };
}
