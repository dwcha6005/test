import { useEffect, useState } from "react";
import Modal from "./components/Modal.jsx";
import btn from "./Button.module.css";
import photo1 from "./assets/gallery1.svg";
import photo2 from "./assets/gallery2.svg";
import photo3 from "./assets/gallery3.svg";

/*
  ch16 실습 - 팀 프로젝트 준비

  < 문제 1. CSS Modules 버튼 컴포넌트 > [기초]
  ① Button.module.css 를 이용해 <Button variant="primary" size="small">저장</Button> 처럼 쓰는 컴포넌트를 만드시오.
     - variant : "default"(기본) / "primary" / "danger"
     - size    : "small" 이면 작은 버튼
  ② 나머지 props(onClick, disabled, type ...)는 그대로 <button>에 전달하시오. (...rest)

  < 문제 2. 확인 모달 > [응용]
  ① 수업의 Modal을 이용해 ConfirmModal({ open, message, onConfirm, onCancel }) 를 만드시오.
  ② 할 일 목록의 [삭제]를 누르면 "○○을(를) 삭제할까요?" 모달을 띄우고,
     [삭제]를 누르면 실제로 삭제, [취소]를 누르면 그대로 두시오.
     힌트) 삭제할 항목을 state에 기억해 둔다. (deleteTarget)

  < 문제 3. usePagination 커스텀 훅 > [응용]
  ① const { page, setPage, totalPages, currentItems } = usePagination(목록, 페이지당개수) 를 만드시오.
  ② 상품 37개 목록에 적용하고, 페이지당 개수를 5 / 10 / 20 중에서 고를 수 있게 하시오.
  ③ 페이지당 개수를 바꾸면 1페이지로 돌아가게 하시오.

  < 문제 4. 이미지 갤러리 > [심화]
  ① assets 폴더의 gallery1 ~ 3.svg 를 import 해서 썸네일(가로 120px)로 보여 주시오.
  ② 썸네일을 클릭하면 모달로 크게 보여 주시오.
  ③ 모달 안에 [이전] [다음] 버튼을 만들고, 키보드 ← → 로도 넘길 수 있게 하시오. (마지막 다음은 처음으로)

  ※ 표시 규칙 : ❌ 학생들이 자주 쓰는 틀린 답 (주석) / ✅ 정답
*/


// < 문제 1 >
// ❌ ...rest 없이 필요한 것만 받기
// function Button({ variant, size, children }) {
//   return <button className={...}>{children}</button>;
// }
// → <Button onClick={...}> 을 눌러도 아무 일도 없고, disabled도 안 먹는다. onClick, disabled가 <button>까지 안 넘어갔다.
//   나머지 props는 ...rest 로 모아서 그대로 넘긴다. (children도 rest 안에 들어 있다)

// ✅
function Button({ variant = "default", size, className = "", ...rest }) {
  const classNames = [btn.btn, btn[variant], size === "small" ? btn.small : "", className].filter(Boolean).join(" ");
  return <button className={classNames} {...rest} />;
}

function ButtonPractice() {
  return (
    <section>
      <h3>문제 1. CSS Modules 버튼</h3>
      <Button>기본</Button>
      <Button variant="primary">저장</Button>
      <Button variant="danger">삭제</Button>
      <Button variant="primary" size="small">
        작은 버튼
      </Button>
      <Button disabled>비활성</Button>
    </section>
  );
}


// < 문제 2 >
function ConfirmModal({ open, message, onConfirm, onCancel }) {
  return (
    <Modal open={open} title="확인" onClose={onCancel}>
      <p>{message}</p>
      <Button variant="danger" onClick={onConfirm}>
        삭제
      </Button>
      <Button onClick={onCancel}>취소</Button>
    </Modal>
  );
}

function ConfirmPractice() {
  const [todos, setTodos] = useState(["React 복습", "장보기", "운동하기"]);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const confirmDelete = () => {
    setTodos((prev) => prev.filter((todo) => todo !== deleteTarget));
    // ❌ 아래 줄을 빼면 → 삭제는 되는데 모달이 안 닫힌다. (deleteTarget이 남아 있어서 open이 계속 true)
    setDeleteTarget(null);
  };

  return (
    <section>
      <h3>문제 2. 확인 모달</h3>
      <ul>
        {todos.map((todo) => (
          <li key={todo}>
            {todo}{" "}
            <Button size="small" variant="danger" onClick={() => setDeleteTarget(todo)}>
              삭제
            </Button>
          </li>
        ))}
      </ul>
      <ConfirmModal
        open={deleteTarget !== null}
        message={`"${deleteTarget}"을(를) 삭제할까요?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </section>
  );
}


// < 문제 3 >
function usePagination(items, pageSize) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const start = (page - 1) * pageSize;
  const currentItems = items.slice(start, start + pageSize);

  return { page, setPage, totalPages, currentItems };
}

const products = Array.from({ length: 37 }, (_, i) => `상품 ${i + 1}`);

function PaginationPractice() {
  const [pageSize, setPageSize] = useState(5);
  const { page, setPage, totalPages, currentItems } = usePagination(products, pageSize);

  const changeSize = (e) => {
    setPageSize(Number(e.target.value));
    // ❌ setPage(1)을 빼면
    // → 5개씩 보기로 8페이지에 있다가 20개씩으로 바꾸면 전체가 2페이지뿐이라 빈 화면 + "8 / 2"
    setPage(1);
  };

  return (
    <section>
      <h3>문제 3. usePagination</h3>
      <select value={pageSize} onChange={changeSize}>
        {[5, 10, 20].map((n) => (
          <option key={n} value={n}>
            {n}개씩
          </option>
        ))}
      </select>
      <p>{currentItems.join(", ")}</p>
      <Button size="small" disabled={page === 1} onClick={() => setPage(page - 1)}>
        이전
      </Button>
      {page} / {totalPages}
      <Button size="small" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
        다음
      </Button>
    </section>
  );
}


// < 문제 4 >
const photos = [
  { src: photo1, title: "바다" },
  { src: photo2, title: "숲" },
  { src: photo3, title: "밤하늘" },
];

function GalleryPractice() {
  const [index, setIndex] = useState(null); // 크게 보는 사진 번호 (null이면 닫힘)

  // ❌ const prev = () => setIndex((i) => (i - 1) % photos.length);
  // → 첫 사진에서 [이전]을 누르면 (0 - 1) % 3 = -1 → photos[-1]은 undefined
  //   "Cannot read properties of undefined (reading 'title')" 화면이 깨진다. → 길이를 더한 뒤 나눈다.
  const prev = () => setIndex((i) => (i - 1 + photos.length) % photos.length);
  const next = () => setIndex((i) => (i + 1) % photos.length);

  // 모달이 열렸을 때만 ← → 키 사용
  useEffect(() => {
    if (index === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKeyDown);
    // ❌ return을 빼면 → 사진을 넘길 때마다 keydown 이벤트가 하나씩 더 쌓여서 → 키 한 번에 여러 장씩 넘어간다.
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section>
      <h3>문제 4. 이미지 갤러리</h3>
      {photos.map((photo, i) => (
        <img
          key={photo.title}
          src={photo.src}
          alt={photo.title}
          width={120}
          style={{ marginRight: 8, cursor: "pointer" }}
          onClick={() => setIndex(i)}
        />
      ))}

      <Modal open={index !== null} title={index !== null ? photos[index].title : ""} onClose={() => setIndex(null)}>
        {index !== null && <img src={photos[index].src} alt={photos[index].title} style={{ width: 320, display: "block" }} />}
        <p>
          <Button onClick={prev}>◀ 이전</Button>
          {index !== null && `${index + 1} / ${photos.length}`}
          <Button onClick={next}>다음 ▶</Button>
        </p>
      </Modal>
    </section>
  );
}


export default function Practice() {
  return (
    <div>
      <h1>ch16 실습 정답</h1>
      <ButtonPractice />
      <ConfirmPractice />
      <PaginationPractice />
      <GalleryPractice />
    </div>
  );
}
