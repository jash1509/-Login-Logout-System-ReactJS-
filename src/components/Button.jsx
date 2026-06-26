import './Button.css';

export default function Button({
  type = 'button',
  onClick,
  isLoading = false,
  disabled = false,
  className = '',
  id,
  children,
}) {
  return (
    <button
      type={type}
      className={`btn-reusable ${className} ${isLoading ? 'loading' : ''}`}
      disabled={disabled || isLoading}
      onClick={onClick}
      id={id}
    >
      {isLoading ? (
        <div className="btn-spinner"></div>
      ) : (
        children
      )}
    </button>
  );
}
