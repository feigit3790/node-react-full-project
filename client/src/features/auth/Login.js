import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { useEffect, useState } from "react";
import { useLoginMutation } from "./authApiSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setToken } from "./authSlice";
import Alert from '@mui/material/Alert';

const Login = () => {
  const [login, { isError, isSuccess, error, data }] = useLoginMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    userName: '',
    password: ''
  });

  useEffect(() => {
    if (isSuccess) {
      console.log("token:", data);
      dispatch(setToken(data));
      navigate("/Products");
    }
  }, [isSuccess]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData);
  };


  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2 className="login-title">התחברות ל־Hi5 Shop</h2>

        { isError && <Alert severity="error">משתמש לא קיים</Alert> }

        <form onSubmit={handleSubmit} className="login-form">
          <div className="p-field">
            <label htmlFor="userName">שם משתמש</label>
            <InputText
              id="userName"
              name="userName"
              value={formData.userName}
              onChange={handleChange}
              className="p-inputtext-lg"
              required
            />
          </div>

          <div className="p-field">
            <label htmlFor="password">סיסמה</label>
            <Password
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              toggleMask
              feedback={false}
              className="p-inputtext-lg"
              required
            />
          </div>

          <Button type="submit" label="התחבר" icon="pi pi-sign-in" className="p-button-lg p-button-rounded login-btn" />
          {isError&&<Button type="submit" label="להרשמה" icon="pi pi-sign-in" className="p-button-lg p-button-rounded login-btn" onClick={()=>navigate("/register")}/>}
        </form>
      </div>
    </div>
  );
};

export default Login;