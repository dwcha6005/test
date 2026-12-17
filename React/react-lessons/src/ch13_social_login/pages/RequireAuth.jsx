import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

/*
  [순서08] 로그인해야 볼 수 있는 페이지 감싸기 (ch08 실습 문제 4 복습)

  <RequireAuth><MyPage /></RequireAuth>

  checking 중에 바로 /login으로 보내면, 새로고침할 때마다 로그인 페이지로 튕긴다.
  → 저장된 토큰 확인이 끝날 때까지 기다린다.
*/
export default function RequireAuth({ children }) {
  const { user, checking } = useAuth();

  // ❌ 아래 checking 줄을 빼면
  // → 로그인한 상태로 마이페이지에서 새로고침하면 주소가 /login 으로 튕겼다가 다시 /mypage 로 돌아온다.
  //   새로고침 직후에는 토큰 확인(getMe, 0.3초)이 끝나기 전이라 user가 잠깐 null이기 때문
  //   (Login 페이지가 "이미 로그인했으면 /mypage로" 보내 줘서 돌아올 뿐, 다른 보호 페이지였다면 /mypage로 바뀐다)

  // ✅
  if (checking) return <p>로그인 상태 확인 중...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
