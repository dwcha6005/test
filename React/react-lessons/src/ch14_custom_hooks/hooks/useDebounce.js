import { useEffect, useState } from "react";

/*
  [순서06] useDebounce - 값이 바뀌고 delay(ms) 동안 더 바뀌지 않으면 그때 반영

  const debouncedKeyword = useDebounce(keyword, 500);

  검색창에 한 글자 칠 때마다 요청하지 않고, 입력이 멈추면 한 번만 요청할 때 쓴다. (ch06 실습 5번)
*/
export default function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    // ❌ return (clearTimeout)을 빼면
    // → 디바운스가 안 된다. 글자마다 0.5초 "늦게" 따라 바뀔 뿐, 결국 글자마다 반영되고 요청도 글자마다 나간다.
    return () => clearTimeout(id); // 값이 또 바뀌면 이전 타이머 취소
  }, [value, delay]);

  return debounced;
}
