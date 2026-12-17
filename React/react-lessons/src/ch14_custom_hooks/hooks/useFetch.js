import { useEffect, useState } from "react";

/*
  [순서05] useFetch - 주소만 주면 data, loading, error를 돌려준다

  const { data, loading, error } = useFetch("https://.../users");

  ch06 [순서04], [순서05]에서 매번 쓰던 코드 (loading, error state + ignore 플래그)를 그대로 옮겼다.
  url이 바뀌면 다시 요청한다.
*/
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // ❌ 아래 줄을 빼면
    // → 검색어가 없을 때도 fetch("")가 실행된다. 빈 주소는 "지금 페이지(HTML)"를 다시 요청하는 것이다.
    //   Network 탭에 쓸데없는 요청이 생기고, res.json()에서 "Unexpected token '<'" 에러가 error에 담긴다.
    //   ([순서06]은 검색어가 없으면 화면에 아무것도 안 그려서 에러가 안 보일 뿐이다)
    if (!url) return;

    let ignore = false;
    setLoading(true);
    setError(null);

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!ignore) setData(json);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    // ❌ ignore를 빼면 → 회원 번호를 빠르게 바꿀 때 늦게 온 이전 응답이 화면을 덮어쓸 수 있다. (ch06 [순서05])
    return () => {
      ignore = true;
    };
  }, [url]);

  return { data, loading, error };
}
