import './ErrorMessage.css';

export default function ErrorMessage({ message, id }) {
  if (!message) return null;

  return (
    <div className="error-message" id={id}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="error-icon">
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </svg>
      <span className="error-text">{message}</span>
    </div>
  );
}
