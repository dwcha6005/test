import { Component } from "react";

/*
  [순서07] 에러 화면 - Error Boundary

  - 자식 컴포넌트가 렌더링 중에 에러를 던지면, 원래는 앱 전체가 하얀 화면이 된다.
  - ErrorBoundary로 감싸 두면 그 부분만 "대체 화면"을 보여 주고 나머지는 정상 동작한다.
  - 지금도 class 컴포넌트로만 만들 수 있는 거의 유일한 기능이다.
    (class 문법은 08_object 04_class 참고, 실무에서는 react-error-boundary 라이브러리도 많이 쓴다)

  주의 : 이벤트 함수(onClick 안)나 fetch(비동기)에서 난 에러는 잡지 못한다. → try / catch, .catch() 로 처리
*/
export default class ErrorBoundary extends Component {
  state = { error: null };

  // 자식에서 에러가 나면 호출 → state를 바꿔서 대체 화면을 그린다
  static getDerivedStateFromError(error) {
    return { error };
  }

  // 에러 기록 (실무에서는 에러 수집 서비스로 보낸다)
  componentDidCatch(error, info) {
    console.log("에러 발생 :", error.message, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 12, background: "#fff0f0", border: "1px solid crimson" }}>
          <p>⚠️ 이 부분을 표시하는 중 문제가 생겼습니다.</p>
          <button onClick={() => this.setState({ error: null })}>다시 시도</button>
        </div>
      );
    }
    return this.props.children;
  }
}
