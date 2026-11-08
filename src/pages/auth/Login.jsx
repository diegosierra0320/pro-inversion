import { useForm } from 'react-hook-form';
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
                navigate("/profile");
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [loginSuccess, navigate]);


    return (
        <AuthLayout>
            <span className="auth-form-eyebrow">Bienvenido de nuevo</span>
            <h1>Ingresa a tu cuenta</h1>
            <p className="auth-form-intro">Gestiona tus inversiones de forma eficiente.</p>

            <form className='form-vertical-login' onSubmit={handleSubmit(submit)}>
                <div className='form-group-login'>
                    <label htmlFor="login-email">Correo electrónico</label>
                    <input {...register("email", { required: true })} id="login-email" type="email" placeholder="nombre@correo.com" autoComplete="email" />
                    {errors.email && <span className='error-message'>Este campo es obligatorio</span>}
                </div>

                <div className='form-group-login'>
                    <label htmlFor="login-password">Contraseña</label>
                    <input {...register("password", { required: true, minLength: 8 })} id="login-password" type="password" placeholder="Ingresa tu contraseña" autoComplete="current-password" />
                    {errors.password?.type === 'required' && <span className='error-message'>Por favor ingresa una contraseña</span>}
                    {errors.password?.type === 'minLength' && <span className='error-message'>La contraseña debe tener al menos 8 caracteres</span>}
                </div>

                <a className="forgot-password" href="/forgot-password">¿Olvidaste tu contraseña?</a>
                <button
                    className="auth-submit-button"
                    type="submit"
                    disabled={loginLoading || !isValid}
                    >
                    {loginLoading ? <BeatLoader size={10} color="#fff" /> : "Iniciar sesión"}
                </button>
            </form>
            {responseLogin?.message && <p className={`auth-response ${responseLogin.status === 200 ? 'auth-response--success' : ''}`}>{responseLogin.message}</p>}
            <div className='register-link'>
                <p>¿No tienes una cuenta? <a href="/register">Crear una cuenta nueva</a></p>
            </div>
        </AuthLayout>
    );
}

export default Login;