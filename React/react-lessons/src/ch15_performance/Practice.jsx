import { lazy, memo, Suspense, useCallback, useMemo, useState } from "react";

/*
  ch15 실습 - 성능 최적화

  아래 상품 목록 화면은 검색어를 입력할 때마다 상품 행(ProductRow) 전체가 다시 그려진다.
  콘솔 로그를 보면서 하나씩 최적화하시오.

  < 문제 1. memo > [기초]
  ① ProductRow를 memo로 감싸시오.
  ② "장바구니 개수"만 바뀔 때 상품 행 로그가 찍히지 않는지 확인하시오.
     (아직 onAdd 함수 때문에 계속 찍힌다 → 문제 2)

  < 문제 2. useCallback > [응용]
  ① ProductRow에 넘기는 onAdd 함수를 useCallback으로 감싸시오.
  ② 의존성 배열이 비어 있어도 동작하도록 함수형 업데이트를 사용하시오.
  ③ 이제 [담기]를 눌러도 상품 행 로그가 찍히지 않아야 한다.

  < 문제 3. useMemo > [응용]
  ① 검색어로 걸러진 목록(filtered)과 가격 합계(total)를 useMemo로 계산하시오.
  ② [정렬] 버튼은 가격 오름차순 / 내림차순을 바꾼다. 정렬도 useMemo 안에서 처리하시오.
     (원본 배열을 직접 sort 하지 말 것 - ch07 실습 2번)
  ③ 장바구니 개수만 바뀔 때는 계산 로그가 찍히지 않아야 한다.

  < 문제 4. lazy > [심화]
  ① AdminPanel.jsx를 lazy로 불러오시오.
  ② [관리자 모드] 체크박스를 켰을 때만 보여 주고, 불러오는 동안 "관리자 화면 준비 중..."을 표시하시오.
  ③ Network 탭에서 체크하는 순간 AdminPanel.jsx를 내려받는지 확인하시오.

  ※ 표시 규칙 : ❌ 학생들이 자주 쓰는 틀린 답 (주석) / ✅ 정답
*/

const AdminPanel = lazy(() => import("./AdminPanel.jsx"));

const products = [
  { id: 1, name: "무선 이어폰", price: 89000 },
  { id: 2, name: "기계식 키보드", price: 129000 },
  { id: 3, name: "게이밍 마우스", price: 59000 },
  { id: 4, name: "모니터 받침대", price: 35000 },
  { id: 5, name: "USB 허브", price: 25000 },
  { id: 6, name: "노트북 거치대", price: 42000 },
];


// < 문제 1 >
const ProductRow = memo(function ProductRow({ product, onAdd }) {
  console.log(`ProductRow 렌더링 : ${product.name}`);
  return (
    <li>
      {product.name} - {product.price.toLocaleString()}원 <button onClick={() => onAdd(product.id)}>담기</button>
    </li>
  );
});


export default function Practice() {
  const [keyword, setKeyword] = useState("");
  const [ascending, setAscending] = useState(true);
  const [cartCount, setCartCount] = useState(0);
  const [admin, setAdmin] = useState(false);

  // < 문제 2 >
  // ❌ const handleAdd = useCallback((id) => setCartCount(cartCount + 1), []);
  // → [담기]를 여러 번 눌러도 장바구니가 1개에서 멈춘다. (처음의 cartCount 0을 계속 기억, App.jsx [순서03])

  // ✅
  const handleAdd = useCallback((id) => {
    console.log(`${id}번 상품 담기`);
    setCartCount((prev) => prev + 1);
  }, []);

  // < 문제 3 >
  const { filtered, total } = useMemo(() => {
    console.log("목록 계산 (필터 + 정렬 + 합계)");
    const list = products
      .filter((p) => p.name.includes(keyword))
      .sort((a, b) => (ascending ? a.price - b.price : b.price - a.price)); // filter가 새 배열을 만들어서 원본은 안전
    const sum = list.reduce((acc, p) => acc + p.price, 0);
    return { filtered: list, total: sum };
    // ❌ 의존성에 ascending을 빠뜨리면 → [정렬] 버튼을 눌러도 순서가 안 바뀐다. (글자는 바뀌는데 목록은 그대로)
    // ❌ products.sort(...) 를 filter 없이 바로 하면 → 원본 배열이 바뀐다. (ch07 실습 2번)
  }, [keyword, ascending]);

  return (
    <div>
      <h1>ch15 실습 정답</h1>

      <p>🛒 장바구니 {cartCount}개</p>
      <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="상품 검색" />
      <button onClick={() => setAscending(!ascending)}>정렬 : {ascending ? "가격 낮은 순" : "가격 높은 순"}</button>

      <ul>
        {filtered.map((product) => (
          <ProductRow key={product.id} product={product} onAdd={handleAdd} />
        ))}
      </ul>
      <p>
        검색 결과 {filtered.length}개 / 합계 {total.toLocaleString()}원
      </p>

      {/* < 문제 4 > */}
      <label>
        <input type="checkbox" checked={admin} onChange={(e) => setAdmin(e.target.checked)} /> 관리자 모드
      </label>
      {admin && (
        <Suspense fallback={<p>관리자 화면 준비 중...</p>}>
          <AdminPanel />
        </Suspense>
      )}
    </div>
  );
}
