import styles from './CustomButton.module.css';

const CustomButton = ({ children, type, size = 'medium', onClick }) => {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[size]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default CustomButton;
