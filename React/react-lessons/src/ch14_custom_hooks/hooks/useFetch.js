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

    return () => {
      ignore = true;
    };
  }, [url]);

  return { data, loading, error };
}
