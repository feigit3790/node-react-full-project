import { useEffect, useState } from "react"
import { useRegisterMutation } from './authApiSlice'
import { useNavigate } from "react-router-dom"
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { useGetItemsQuery } from '../item/itemApilice';
import Alert from '@mui/material/Alert';

const Register = () => {
    const [register, { isError, isSuccess, isLoading, error, data }] = useRegisterMutation()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        userName: "",
        password: "",
        name: "",
        email: ""
    })

    const { data: products = [], isLoadingg, isErrorr, refetch } = useGetItemsQuery();

    useEffect(() => {
        if (isSuccess) {
            console.log("Registration Successful");
            navigate("/login");
        }
    }, [isSuccess, navigate])

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        await register(formData).unwrap();
        navigate('/Login')
    }
   

    return (
        <div className="container">
          <header>
            <h1>Hi5 Shop</h1>
          </header>
      
          <main className="split-screen">
            <section className="left-side">
              <div className="register-container">
              
              { isError && <Alert severity="error">שם משתמש קיים נא לבחור שם אחר!!</Alert> }
                <form onSubmit={handleSubmit} className="register-form">
                  <div className="card">
                    <InputText type="text" name="userName" className="p-inputtext-lg" placeholder="Username" onChange={handleChange} required />
                    <InputText type="password" name="password" className="p-inputtext-lg" placeholder="Password" onChange={handleChange} required />
                    <InputText type="text" name="name" className="p-inputtext-lg" placeholder="name" onChange={handleChange} required />
                    <InputText type="email" name="email" className="p-inputtext-lg" placeholder="Email" onChange={handleChange} required />
                    <Button type="submit" label="Register" />
                  </div>
                </form>
              </div>
            </section>
      
            <section className="right-side">
              <div className="products">
                {products.map((p) => (
                  <div key={p.id} className="card">
                    <img src={`/${p.img}.jpg`} alt={p.name} />
                    <h2>{p.name}</h2>
                    <p className="price">5$</p>
                    <button>קנה עכשיו</button>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      );
}

export default Register