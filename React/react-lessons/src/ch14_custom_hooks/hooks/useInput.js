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

  return { value, setValue, reset, bind: { value, onChange } };
}
