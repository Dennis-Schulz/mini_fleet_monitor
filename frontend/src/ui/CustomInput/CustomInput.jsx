import styles from './CustomInput.module.css';

const CustomInput = ({
  value,
  onChange,
  type,
  placeholder,
  title,
  pattern,
  size = 'medium',
}) => {
  return (
    <div>
      <input
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        className={`${styles.input} ${styles[size]}`}
        required
        pattern={pattern}
        title={title}
      />
    </div>
  );
};

export default CustomInput;
