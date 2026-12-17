import { useState } from "react";
import styled, { createGlobalStyle, css, keyframes, ThemeProvider } from "styled-components";

/*
  ch09. styled-components (CSS-in-JS)

  [순서01] 왜 CSS-in-JS인가? 설치
  [순서02] 기본 문법 - styled.태그`CSS`
  [순서03] props로 스타일 바꾸기 ($transient props)
  [순서04] css 헬퍼로 스타일 묶음 만들기
  [순서05] 스타일 확장 - styled(컴포넌트)
  [순서06] 중첩, 가상 클래스 (&:hover)
  [순서07] keyframes 애니메이션
  [순서08] ThemeProvider (다크 모드), createGlobalStyle


  [순서01] 왜 CSS-in-JS인가?

  일반 CSS 파일의 문제
  - 클래스 이름이 전역 → 다른 컴포넌트의 .button 과 충돌할 수 있다.
  - "이 클래스가 어디서 쓰이는지" 찾기 어렵다. (지워도 되는지 모름)
  - state에 따라 스타일을 바꾸려면 className을 조건으로 붙였다 뗐다 해야 한다.

  styled-components
  - 스타일이 붙은 "컴포넌트"를 만든다. → 클래스 이름은 자동으로 고유하게 만들어진다. (충돌 없음)
  - props로 스타일을 바꿀 수 있다.
  - 컴포넌트를 지우면 스타일도 같이 사라진다.

  설치
    npm install styled-components

  ※ VSCode 확장 "vscode-styled-components" 를 설치하면 CSS 부분에 색과 자동 완성이 생긴다.

  ※ 표시 규칙 (ch06과 같음)
    ❌ : 안 좋은 예제 (주석 처리) / ✅ : 최종 코드
    - 짧은 ❌ : 같은 자리에 주석. ✅ 코드를 주석 처리하고 ❌ 코드를 풀어서 비교
    - 긴 ❌   : BadInside 처럼 컴포넌트를 따로 만들었다. 맨 아래 App에서 주석 해제
*/


/*
  [순서02] 기본 문법

  const 이름 = styled.태그`
    CSS 그대로
  `;

  - 이름은 컴포넌트이므로 대문자로 시작
  - ` ` (백틱, 템플릿 리터럴) 안에 일반 CSS를 쓴다. (camelCase 아님, 세미콜론 필요)
  - 컴포넌트는 함수 "밖"에 만든다. (안에 만들면 렌더링마다 새로 생성되어 느려지고 경고 발생)
*/
const Box = styled.div`
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 12px;
`;

// ❌ 1. 백틱 안에 JS 스타일(camelCase)로 쓰기
// const BadBox = styled.div`
//   borderRadius: 8px;
//   marginBottom: 12px;
// `;
// → 에러도 없이 그냥 무시된다. (CSS에는 borderRadius라는 속성이 없다) 백틱 안은 border-radius 처럼 CSS 그대로

// ❌ 2. 세미콜론 빠뜨리기
// const BadBox = styled.div`
//   padding: 16px
//   border: 1px solid #ddd;
// `;
// → 두 줄이 "padding: 16px border: 1px solid #ddd" 한 줄로 읽혀서 padding, border 둘 다 적용되지 않는다.

// ❌ 3. 컴포넌트 함수 "안"에서 만들기 → 아래 BadInside 컴포넌트 참고

const Title = styled.h2`
  margin: 0 0 8px;
  font-size: 18px;
  color: royalblue;
`;


/*
  [순서03] props로 스타일 바꾸기

  ${(props) => ...} 안에서 props를 받아 값을 정할 수 있다.

  $ 붙은 props (transient props)
  - <Button $primary> 처럼 이름 앞에 $를 붙이면 스타일 계산에만 쓰이고, 실제 HTML 태그에는 전달되지 않는다.
  - $를 안 붙이면 primary가 실제 <button> 태그까지 넘어가서 콘솔에 경고가 2개 나온다.
    (styled-components : unknown prop "primary" / React : non-boolean attribute `primary`)
  → 스타일용 props에는 항상 $를 붙인다.
*/
const Button = styled.button`
  padding: 8px 16px;
  margin-right: 6px;
  border: 1px solid royalblue;
  border-radius: 6px;
  cursor: pointer;

  background-color: ${(props) => (props.$primary ? "royalblue" : "white")};
  color: ${(props) => (props.$primary ? "white" : "royalblue")};

  /* ❌ 함수 없이 props를 바로 사용  (※ 백틱 안이라 $ 와 { 사이를 띄어 둠. 실제로는 붙여 쓴다)
     background-color: $ {props.$primary ? "royalblue" : "white"};
     → "props is not defined" 에러로 화면이 깨진다.
       props는 $ {(props) => ...} 처럼 "함수"로 받아야 한다. */

  /* [순서06] & 는 "이 컴포넌트 자신"을 뜻한다. (SCSS와 같은 문법) */
  &:hover {
    opacity: 0.8;
  }

  &:disabled {
    border-color: #ccc;
    background-color: #eee;
    color: #999;
    cursor: not-allowed;
  }
`;


/*
  [순서04] css 헬퍼

  여러 줄의 스타일을 조건에 따라 한꺼번에 넣을 때 css`...` 를 사용한다.
  ${({ $size }) => sizes[$size]}  ← props를 구조 분해해서 받아도 된다.
*/
const sizes = {
  small: css`
    padding: 4px 8px;
    font-size: 12px;
  `,
  medium: css`
    padding: 8px 16px;
    font-size: 14px;
  `,
  large: css`
    padding: 12px 24px;
    font-size: 18px;
  `,
};

const SizeButton = styled(Button)`
  ${({ $size = "medium" }) => sizes[$size]}
`;


/*
  [순서05] 스타일 확장 - styled(기존컴포넌트)

  이미 만든 스타일을 그대로 가져와서 일부만 바꾼다. (위의 SizeButton도 확장)
*/
// ❌ Button의 CSS를 통째로 복사해서 DangerButton을 새로 만들기
// const DangerButton = styled.button` padding: 8px 16px; margin-right: 6px; ... (Button 내용 전부) ... `;
// → 동작은 한다. 하지만 Button을 고치면 DangerButton도 일일이 고쳐야 한다. 바뀌는 부분만 덮어쓴다.

// ✅
const DangerButton = styled(Button)`
  border-color: crimson;
  background-color: ${(props) => (props.$primary ? "crimson" : "white")};
  color: ${(props) => (props.$primary ? "white" : "crimson")};
`;


/*
  [순서06] 중첩

  부모 스타일 안에서 자식 태그나 클래스를 선택할 수 있다.
*/
const Card = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border-radius: 8px;
  background-color: #f7f8fc;

  img {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background-color: #cdd5f3;
  }

  .name {
    font-weight: bold;
  }

  .job {
    color: gray;
    font-size: 13px;
  }

  /* ❌ & 를 빼고 쓰기
     :hover .name { color: royalblue; }
     → 마우스를 올려도 색이 안 바뀐다. & 가 없으면 "Card 안쪽의 다른 요소에 hover" 라는 뜻이 된다. */

  /* ✅ & = Card 자신 → "Card에 hover 했을 때 안쪽의 .name" */
  &:hover .name {
    color: royalblue;
  }
`;


/*
  [순서07] keyframes 애니메이션

  const 이름 = keyframes` from {...} to {...} `;
  animation: ${이름} 1s ... ;
*/
const spin = keyframes`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  width: 32px;
  height: 32px;
  border: 4px solid #ddd;
  border-top-color: royalblue;
  border-radius: 50%;

  /* ❌ 변수 이름을 그냥 쓰기
     animation: spin 1s linear infinite;
     → 안 돈다. keyframes는 "spin"이 아니라 자동으로 만든 고유 이름(예: kVEzUc)으로 등록되기 때문
       spin 변수를 $ {spin} 처럼 넣어야 그 이름이 들어간다. (※ 백틱 안이라 $ 와 { 사이를 띄어 둠) */

  /* ✅ */
  animation: ${spin} 1s linear infinite;
`;


/*
  [순서08] ThemeProvider, createGlobalStyle

  ThemeProvider
  - <ThemeProvider theme={객체}> 로 감싸면, 안쪽의 모든 styled 컴포넌트가 props.theme 로 값을 읽을 수 있다.
  - 색, 글꼴 크기 같은 "디자인 규칙"을 한 곳에 모아 둔다. → 다크 모드 전환이 쉬워진다.
  - 원리는 ch10 Context API와 같다. (props 없이 깊은 곳까지 값 전달)

  createGlobalStyle
  - body 같은 전역 스타일을 컴포넌트로 만든다. 화면 어디든 한 번 렌더링하면 적용된다.
*/
const lightTheme = { bg: "#ffffff", text: "#222222", panel: "#f1f3f9", point: "royalblue" };
const darkTheme = { bg: "#1e1f24", text: "#eeeeee", panel: "#2c2e36", point: "#8ea8ff" };

const GlobalStyle = createGlobalStyle`
  body {
    background-color: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    transition: background-color 0.3s;
  }
`;

const ThemePanel = styled.div`
  padding: 16px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.panel};

  strong {
    color: ${({ theme }) => theme.point};
  }
`;


/*
  ❌ [순서02] styled 컴포넌트를 함수 "안"에서 만들기 (App에서 <BadInside /> 주석 해제)
*/
function BadInside() {
  const [text, setText] = useState("");

  // ❌ 렌더링될 때마다 새 컴포넌트가 만들어진다
  const MyInput = styled.input`
    padding: 8px;
    border: 2px solid crimson;
  `;
  // → 글자를 하나 칠 때마다 입력창이 "새 컴포넌트"로 바뀌어서 포커스가 빠진다. (한 글자 치면 커서가 사라짐)
  //   콘솔 경고 : "The component styled.input with the id of ... has been created dynamically."
  //   → styled 컴포넌트는 항상 함수 "밖"에 만든다.

  return (
    <Box>
      <Title>[순서02-❌] 함수 안에서 styled 만들기</Title>
      <MyInput value={text} onChange={(e) => setText(e.target.value)} placeholder="글자를 입력해 보기" />
    </Box>
  );
}

/*
  ❌ [순서08] ThemeProvider 바깥에서 theme 사용 (App에서 <BadNoTheme /> 주석 해제)
*/
function BadNoTheme() {
  // ThemePanel은 theme.panel, theme.point를 읽는데, 이 컴포넌트는 ThemeProvider 밖에 있다.
  // → 에러는 안 나지만 theme이 빈 객체라 배경색, 글자색이 하나도 안 들어간다.
  //   theme을 쓰는 컴포넌트는 반드시 ThemeProvider 안에 둔다.
  return (
    <ThemePanel>
      [순서08-❌] ThemeProvider 밖의 ThemePanel : <strong>색이 안 들어간다</strong>
    </ThemePanel>
  );
}

export default function App() {
  const [active, setActive] = useState(false);
  const [dark, setDark] = useState(false);

  return (
    <>
    {/* <BadNoTheme /> */}
    <ThemeProvider theme={dark ? darkTheme : lightTheme}>
      <GlobalStyle />
      <h1>ch09. styled-components</h1>

      <Box>
        <Title>[순서02] 기본 문법</Title>
        <p>Box, Title은 styled로 만든 컴포넌트다. 개발자 도구에서 클래스 이름을 확인해 보자.</p>
      </Box>

      {/* <BadInside /> */}

      <Box>
        <Title>[순서03] props로 스타일 바꾸기</Title>
        <Button>기본</Button>
        <Button $primary>primary</Button>
        <Button $primary={active} onClick={() => setActive(!active)}>
          클릭하면 토글 ({active ? "ON" : "OFF"})
        </Button>
        <Button disabled>disabled</Button>

        {/* ❌ $ 없이 스타일용 props 전달 (Button 안의 props.$primary도 props.primary로 바꿔서 비교)
            <Button primary>$ 없음</Button>
            → 색은 바뀌지만 콘솔 경고가 2개 나온다.
              styled-components : it looks like an unknown prop "primary" is being sent through to the DOM
              React             : Received `true` for a non-boolean attribute `primary`
              스타일용 값이 실제 HTML 태그까지 넘어갔다는 뜻이다. $를 붙이면 스타일 계산에만 쓰이고 태그로는 안 넘어간다. */}
      </Box>

      <Box>
        <Title>[순서04] css 헬퍼 / [순서05] 확장</Title>
        <SizeButton $size="small">small</SizeButton>
        <SizeButton>medium</SizeButton>
        <SizeButton $size="large" $primary>
          large
        </SizeButton>
        <DangerButton>삭제</DangerButton>
        <DangerButton $primary>정말 삭제</DangerButton>
      </Box>

      <Box>
        <Title>[순서06] 중첩</Title>
        <Card>
          <img alt="" />
          <div>
            <div className="name">홍길동</div>
            <div className="job">프론트엔드 개발자</div>
          </div>
        </Card>
      </Box>

      <Box>
        <Title>[순서07] keyframes</Title>
        <Spinner />
      </Box>

      <Box>
        <Title>[순서08] ThemeProvider</Title>
        <ThemePanel>
          현재 테마 : <strong>{dark ? "다크" : "라이트"}</strong>
        </ThemePanel>
        <p>
          <Button $primary onClick={() => setDark(!dark)}>
            테마 전환
          </Button>
        </p>
      </Box>
    </ThemeProvider>
    </>
  );
}
