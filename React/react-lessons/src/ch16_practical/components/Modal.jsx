import { useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./Modal.module.css";

/*
  [순서05] 모달 - createPortal

  createPortal(화면, 넣을 DOM 요소)
  - 컴포넌트는 원래 자리(부모 안)에 있지만, 실제 HTML은 document.body 바로 아래에 그려진다.
  - 부모에 overflow: hidden 이나 z-index가 있어도 모달이 가려지지 않는다.
  - state, props, 이벤트는 원래 자리의 컴포넌트처럼 그대로 동작한다.

  사용
    <Modal open={isOpen} title="제목" onClose={() => setIsOpen(false)}>
      내용
    </Modal>
*/
export default function Modal({ open, title, onClose, children }) {
  // Esc 키로 닫기 (10_event 키보드 이벤트)
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    // 바깥(어두운 배경)을 클릭하면 닫기
    <div className={styles.backdrop} onClick={onClose}>
      {/* 안쪽 클릭은 바깥으로 전파되지 않게 (10_event 05 stopPropagation) */}
      <div className={styles.box} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        {title && <h3 className={styles.title}>{title}</h3>}
        {children}
      </div>
    </div>,
    document.body
  );
}
