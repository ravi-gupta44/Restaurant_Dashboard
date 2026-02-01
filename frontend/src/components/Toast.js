import React from 'react';

function Toast({ message, type }) {
  return (
    <div className={`toast toast-${type}`}>
      <p className="toast-message">
        {type === 'success' ? '✓ ' : '✗ '}
        {message}
      </p>
    </div>
  );
}

export default Toast;