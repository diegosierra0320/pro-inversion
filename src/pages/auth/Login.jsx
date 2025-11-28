import { set, useForm } from 'react-hook-form';
import AuthLayout from '../../layouts/AuthLayout';
import './Login.css';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BeatLoader } from 'react-spinners';
import userService from '../../services/UserServices';
import { useDispatch } from 'react-redux';
import { setUser } from '../../redux/userSlice';

const Login = () => {

    const [responseLogin, setResponseLogin] = useState(null);
    const [loginSuccess, setLoginSuccess] = useState(false);
    const [loginLoading, setLoginLoading] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors, isValid }, reset } = useForm({mode: 'all'});

    
    const submit = async (data) => {
        setLoginLoading(true);

        try {
            const loginResponse = await userService.loginUser(data);
            localStorage.setItem('token', loginResponse.token);
            dispatch(setUser(loginResponse));

            const userProfile = await userService.getUserProfile(loginResponse.id);
            dispatch(setUser(userProfile));
            console.log(userProfile);

            setResponseLogin({message: "Inicio de sesión exitoso", status: 200});
            setLoginSuccess(true);
        }catch (error) {
            setResponseLogin({message: "Error al iniciar sesión, intenta nuevamente o contacte al administrador.", status: error.status});
            setLoginSuccess(false);
            reset();
        } finally {
            setLoginLoading(false);
        }
    }


    useEffect(() => {
        if (loginSuccess === true) {
            const timer = setTimeout(() => {
                navigate("/saving");
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [loginSuccess, navigate]);


    return (
        <AuthLayout>
            <h1>Inicia sesión en tu cuenta</h1>
            <p>Gestiona tus inversiones de forma eficiente.</p>

            <form className='form-vertical-login' onSubmit={handleSubmit(submit)}>
                <div className='form-group-login'>
                    <input {...register("email", { required: true })} type="text" placeholder="Correo electrónico" />
                    {errors.email && <span className='error-message'>Este campo es obligatorio</span>}
                </div>

                <div className='form-group-login'>
                    <input {...register("password", { required: true, minLength: 8 })} type="password" placeholder="Contraseña" />
                    {errors.password?.type === 'required' && <p>Por favor ingresa una contraseña</p>}
                    {errors.password?.type === 'minLength' && <span className='error-message'>La contraseña debe tener al menos 8 caracteres</span>}
                </div>

                <a href="/forgot-password">¿Olvidaste tu contraseña?</a>
                <button
                    style={{ backgroundColor: isValid ? '#13a4ec' : '#ccc' }} 
                    type="submit"
                    disabled={loginLoading}
                    >
                    {loginLoading ? <BeatLoader size={10} color="#fff" /> : "Iniciar sesión"}
                </button>
            </form>
            <p>{responseLogin?.message}</p>
            <div className='register-link'>
                <p>¿No tiene una cuenta? <b><a href="/register">Crear una cuenta nueva</a></b></p>
            </div>
        </AuthLayout>
    );
}

export default Login;