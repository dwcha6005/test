import { useState } from "react";

/*
  [순서03] useToggle - true / false 를 뒤집는 동작

  const [isOpen, toggle] = useToggle(false);
*/
export default function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = () => setValue((prev) => !prev);
  return [value, toggle];
}
