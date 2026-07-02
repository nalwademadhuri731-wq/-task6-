import './Spinner.css';

/**
 * Spinner — Loading indicator component
 * @param {string} size - 'sm' | 'md' | 'lg'
 * @param {string} text - Optional loading text
 * @param {boolean} fullPage - Whether to fill entire viewport
 */
const Spinner = ({ size = 'md', text = '', fullPage = false }) => {
  return (
    <div className={`spinner-wrapper ${fullPage ? 'spinner-wrapper--full' : ''}`}>
      <div className={`spinner spinner--${size}`}>
        <div className="spinner__ring spinner__ring--outer" />
        <div className="spinner__ring spinner__ring--inner" />
        <div className="spinner__dot" />
      </div>
      {text && <p className="spinner__text">{text}</p>}
    </div>
  );
};

export default Spinner;
