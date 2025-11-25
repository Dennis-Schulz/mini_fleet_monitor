import Font from '../../../assets/img/security-robotics-logo.svg';
import styles from './LoginPage.module.css';
import Button from '../../../ui/CustomButton/CustomButton.jsx';
import Input from '../../../ui/CustomInput/CustomInput.jsx';
import { NavLink } from 'react-router-dom';
import '../../../styles/global.css';
import { useState } from 'react';
import { loginUser } from '../../../api/auth.js';
import { useMutation } from '@tanstack/react-query';
import Loader from '../../../ui/Loader/Loader.jsx';
import { useNavigate } from 'react-router-dom';
import { setToken } from '../../../utils/token.js';

const LoginPage = () => {
  const [email, setInputValue] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: () => loginUser(email, password),
    onSuccess: (data) => {
      if (data.token) {
        setToken(data.token);
        navigate('/', { replace: true });
      }
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (email && password) {
      loginMutation.mutate();
    } else {
      alert('Please enter email and password');
    }
  };

  return (
    <div className="authContainer">
      <div className={styles.content}>
        <div className={styles.rightContainer}>
          <form onSubmit={handleSubmit} className={styles.formContainer}>
            <img src={Font} className="App-logo" alt="Font" />
            <div className={styles.inputContainer}>
              <Input
                value={email}
                onChange={(e) => setInputValue(e.target.value)}
                type="text"
                placeholder="Email"
                required
                pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                title="Enter the correct email (for example, user@mail.com )"
              />
              <Input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Password"
                pattern="(?=^.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#\$%\^&\*\(\)\-_\+=\[\]\{\}\|;:'\&quot,.<>\/\?\\`~])[A-Za-z\d!@#\$%\^&\*\(\)\-_\+=\[\]\{\}\|;:'\&quot,.<>\/\?\\`~]+"
                title="Password: at least 8 characters, at least one lowercase, one uppercase, one digit and one special character."
                required
              />
            </div>

            <div className={styles.buttonContainer}>
              <Button type="submit">Log in</Button>
            </div>
            {loginMutation.isLoading && <Loader />}
            <div className={styles.orContainer}>
              <div className={styles.line}></div>
              OR
              <div className={styles.line}></div>
            </div>

            <NavLink to="/reset-password" className={styles.forgotPasswordLink}>
              Forgot password?
            </NavLink>
          </form>

          <div className={styles.signUpContainer}>
            <p>
              Don't have an account?{' '}
              <NavLink to="/signup" className={styles.signUpLink}>
                Sign up
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
