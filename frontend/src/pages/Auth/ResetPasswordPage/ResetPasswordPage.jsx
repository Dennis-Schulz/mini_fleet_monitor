import resetPasswordImage from '../../../assets/img/resetPasswordImage.png';
import styles from './ResetPasswordPage.module.css';
import Button from '../../../ui/CustomButton/CustomButton.jsx';
import Input from '../../../ui/CustomInput/CustomInput.jsx';
import { NavLink } from 'react-router-dom';
import '../../../styles/global.css';

const ResetPasswordPage = () => {
  return (
    <div className="authContainer">
      <div className={styles.rightContainer}>
        <form className={styles.formContainer}>
          <img
            src={resetPasswordImage}
            className={styles.resPasImage}
            alt="Font"
          />
          <p className={styles.title}>Trouble logging in?</p>
          <div>
            <p className={styles.text}>
              Enter your email address and we will send you a link to restore access to your account.
            </p>
          </div>
          <div className={styles.inputContainer}>
            <Input
              type="email"
              placeholder="Email or Username"
              required
              pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
              title="Введите корректный email (например, user@mail.com)"
              size="large"
            />
          </div>
          <div className={styles.buttonContainer}>
            <Button type="submit" size="large">
              Reset your password
            </Button>
          </div>
          <div className={styles.orContainer}>
            <div className={styles.line}></div>
            OR
            <div className={styles.line}></div>
          </div>
          <NavLink to="/signup" className={styles.signupLink}>
            Create new account
          </NavLink>
          <div className={styles.loginContainer}>
            <NavLink to="/login" style={{ textAlign: 'left' }}>
              Back to login
            </NavLink>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
