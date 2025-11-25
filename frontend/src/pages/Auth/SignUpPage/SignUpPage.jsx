import Font from '../../../assets/img/security-robotics-logo.svg';
import styles from './SignUpPage.module.css';
import Button from '../../../ui/CustomButton/CustomButton.jsx';
import Input from '../../../ui/CustomInput/CustomInput.jsx';
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import '../../../styles/global.css';
import { useState } from 'react';
import { registerUser } from '../../../api/auth.js';
import { useMutation } from '@tanstack/react-query';
import Loader from '../../../ui/Loader/Loader.jsx';

const SignUpPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

const registerMutation = useMutation({
  mutationFn: () => registerUser(email, password),
  onSuccess: (data) => {
    if (data.token) {
      localStorage.setItem('token', data.token);
    }
  },
  onError: (error) => {
    console.error(error);
  },
});

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (email && password) {
      registerMutation.mutate();
      alert(`The account with the ${email} name has been successfully created. To access it, log in to this account.`);
      navigate('/login', { replace: true });
    } else {
      alert('Please enter email and password');
    }
  };

  return (
    <div className="authContainer">
      <div className={styles.rightContainer}>
        <form onSubmit={handleSubmit} className={styles.formContainer}>
          <img src={Font} className="appLogo" alt="Font" />
          <div className={styles.inputContainer}>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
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
            <Button type="submit">Sign up</Button>
          </div>
        </form>
        <div className={styles.signUpContainer}>
          <p>
            Have an account?{' '}
            <NavLink to="/login" className={styles.signUpLink}>
              Log in
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
