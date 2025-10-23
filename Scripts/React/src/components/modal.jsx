import React from 'react';

function Modal({ title, isOpen, onClose, children }) {
  // Don't render anything if the modal isn't open
  if (!isOpen) return null;

  // Stop click events inside the modal from closing it
  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    // The overlay covers the whole screen
    <div className="modal-overlay" onClick={onClose}>
      {/* The actual modal content */}
      <div className="modal-content" onClick={handleContentClick}>
        <div className="modal-header">
          <h2>{title}</h2>
          {/* Close button */}
          <button onClick={onClose} className="btn-close">&times;</button>
        </div>
        <div className="modal-body">
          {children} {/* Renders the form passed into it */}
        </div>
      </div>
    </div>
  );
}

export default Modal;