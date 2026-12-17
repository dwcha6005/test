import { useNavigate, useParams } from "react-router";
import { products } from "../data.js";

/*
  [순서04] 동적 라우트 - useParams
  [순서05] 코드로 이동하기 - useNavigate

  <Route path="/products/:id" element={<ProductDetail />} />
  - :id 부분에 어떤 값이 와도 이 페이지가 표시된다. (/products/1, /products/3 ...)
  - useParams()로 주소의 값을 꺼낸다. → { id: "3" }
  - 주의 : 주소에서 꺼낸 값은 항상 "문자열"이다. 숫자 id와 비교하려면 Number()

  const navigate = useNavigate();
  navigate("/products")   → 해당 주소로 이동
  navigate(-1)            → 뒤로 가기 (브라우저 뒤로 버튼과 같음)
  → 버튼 클릭, 로그인 성공, 글 저장 후처럼 "코드에서" 이동할 때 사용한다.
*/
export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // ❌ 1. Number() 없이 비교
  // const product = products.find((p) => p.id === id);
  // → 어떤 상품을 눌러도 "상품을 찾을 수 없습니다." (숫자 1 === 문자열 "1" 은 false)

  // ✅
  const product = products.find((p) => p.id === Number(id));

  // ❌ 2. 렌더링 중(본문)에 navigate 호출
  // if (!product) {
  //   navigate("/products");
  // }
  // → 콘솔 경고 "You should call navigate() in a React.useEffect(), not when your component is first rendered."
  //   주소가 그대로라 이동이 안 된다.
  //   화면을 그리면서 바로 보내고 싶으면 return <Navigate to="/products" replace /> 를 쓴다. (Practice 문제 4)

  if (!product) {
    return (
      <section>
        <h2>상품을 찾을 수 없습니다. (id : {id})</h2>
        <button onClick={() => navigate("/products")}>목록으로</button>
      </section>
    );
  }

  const handleBuy = () => {
    alert(`${product.name} 구매 완료!`);
    navigate("/", { replace: true }); // replace : 뒤로 가기로 이 페이지에 돌아오지 않게

    // ❌ replace 없이 이동
    // navigate("/");
    // → 구매 후 브라우저 [뒤로]를 누르면 방금 구매한 상세 페이지로 다시 돌아온다.
  };

  return (
    <section>
      <h2>{product.name}</h2>
      <p>분류 : {product.category}</p>
      <p>{product.desc}</p>
      <p>가격 : {product.price.toLocaleString()}원</p>
      {/* ❌ <button onClick={navigate(-1)}>뒤로</button>
             → 화면이 그려지는 순간 navigate(-1)이 실행되어 콘솔 경고가 나오고, 정작 버튼을 눌러도 아무 일도 없다.
               onClick에는 "나중에 실행할 함수"를 넘긴다. (ch07 TodoItem과 같은 실수) */}
      <button onClick={() => navigate(-1)}>뒤로</button>
      <button onClick={handleBuy}>구매하기</button>
    </section>
  );
}
