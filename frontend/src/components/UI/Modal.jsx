import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export default function Modal({ children, open, onClose, className = '' }) {
  const dialog = useRef(null);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) {
      node.showModal();
    } else if (!open && node.open) {
      node.close();
    }
  }, [open]);

  function handleCancel(event) {
    event.preventDefault();
    onClose?.();
  }

  const portalElement = document.getElementById('modal');
  if (!portalElement) {
    throw new Error('Das Dialog-Portal #modal fehlt in index.html.');
  }

  return createPortal(
    <dialog
      ref={dialog}
      className={`modal ${className}`.trim()}
      onCancel={handleCancel}
    >
      {children}
    </dialog>,
    portalElement
  );
}
