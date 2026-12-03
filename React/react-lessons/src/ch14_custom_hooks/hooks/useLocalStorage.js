import { useEffect, useState } from "react";

/*
  [순서04] useLocalStorage - useState처럼 쓰는데, 값이 localStorage에 자동 저장된다

  const [theme, setTheme] = useLocalStorage("theme", "light");

  ch07 할 일 앱에서 직접 쓴 코드 (loadTodos + useEffect 저장)를 훅 하나로 묶은 것이다.
*/
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
