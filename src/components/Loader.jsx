import './Loader.css';

export default function Loader({ message = 'Loading...' }) {
  return (
    <div className="loading-screen">
      <div className="loading-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      {message && <p className="loading-text">{message}</p>}
    </div>
  );
}
