import { NavLink, Outlet } from "react-router";

/*
  [순서03] Link와 NavLink
  [순서06] 중첩 라우트와 Outlet

  Layout : 모든 페이지에 공통으로 보이는 틀 (메뉴, 푸터)
  - <Outlet /> 자리에 현재 주소에 맞는 "자식 페이지"가 표시된다.

  NavLink : Link와 같지만, 현재 주소와 일치하면 active 상태가 된다.
  - style이나 className에 함수를 넣으면 { isActive }를 받을 수 있다.
  - end : "/" 처럼 다른 주소의 시작 부분과 겹치는 링크에 붙인다. (정확히 "/"일 때만 active)
*/
const linkStyle = ({ isActive }) => ({
  marginRight: 12,
  fontWeight: isActive ? "bold" : "normal",
  color: isActive ? "crimson" : "royalblue",
});

// ❌ style에 객체를 바로 넣고 isActive를 사용
// <NavLink to="/" style={{ color: isActive ? "crimson" : "royalblue" }}>
// → "isActive is not defined" 에러. isActive는 style에 "함수"를 넣었을 때만 받을 수 있다.

export default function Layout() {
  return (
    <div>
      <nav style={{ padding: "10px 0", borderBottom: "1px solid #ccc", marginBottom: 12 }}>
        {/* ❌ end를 빼면 → "/about", "/products"도 "/"로 시작하므로 모든 페이지에서 "홈"이 같이 active
            <NavLink to="/" style={linkStyle}>홈</NavLink> */}
        <NavLink to="/" end style={linkStyle}>
          홈
        </NavLink>
        <NavLink to="/about" style={linkStyle}>
          소개
        </NavLink>
        <NavLink to="/products" style={linkStyle}>
          상품
        </NavLink>
      </nav>

      {/* ❌ <Outlet />을 빼면 → 메뉴와 푸터만 보이고, 어떤 메뉴를 눌러도 페이지 내용이 안 나온다.
             자식 페이지가 "어디에" 들어갈지 정해 주는 자리가 Outlet이다. */}

      {/* ✅ 자식 라우트의 페이지가 여기에 표시된다 */}
      <Outlet />

      <footer style={{ marginTop: 20, color: "gray" }}>© DOM 마켓</footer>
    </div>
  );
}
