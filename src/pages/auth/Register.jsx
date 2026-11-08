import AuthLayout from "../../layouts/AuthLayout";
import './Register.css';
import userService from "../../services/UserServices";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { BeatLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";

const Register = () => {

    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [registerSuccess, setRegisterSuccess] = useState(false);
    const navigate = useNavigate();
    const { register, handleSubmit, formState: {errors, isValid}, reset } = useForm({mode: 'all'});

    const submit = async (data) => {
        setLoading(true);

        try {
            await userService.createUser(data);
            setResponse({message: "Usuario creado exitosamente", status: 200});
            reset();
            setRegisterSuccess(true);
        } catch (error) {
            setResponse({message: "Error al crear el usuario, intenta nuevamente o contacte al administrador.", status: error.status});
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (registerSuccess === true) {
            const timer = setTimeout(() => {
                navigate("/");
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [registerSuccess, navigate]);


    
        if (registerSuccess === false) {
            return (
            <AuthLayout>
            <span className="auth-form-eyebrow">Tu espacio financiero</span>
            <h1>Crea tu cuenta</h1>
            <p className="auth-form-intro">Regístrate para gestionar tus inversiones y ahorros de forma inteligente.</p>
            <div>
                <form className='form-vertical' onSubmit={handleSubmit(submit)}>
                    <div className='form-group'>
                        <label htmlFor="register-name">Nombres</label>
                        <input {...register("name", { required: true })} id="register-name" type="text" placeholder='Tus nombres' autoComplete="given-name" />
                        {errors.name?.type === 'required' && <span className="error-message">Por favor ingresa tu nombre</span>}
                    </div>

                    <div className='form-group'>
                        <label htmlFor="register-last-name">Apellidos</label>
                        <input {...register("last_name", { required: true })} id="register-last-name" type="text" placeholder='Tus apellidos' autoComplete="family-name" />
                        {errors.last_name?.type === 'required' && <span className="error-message">Por favor ingresa tus apellidos</span>}
                    </div>

                    <div className='form-group'>
                        <label htmlFor="register-email">Correo electrónico</label>
                        <input {...register("email", { required: true })} id="register-email" type="email" placeholder='nombre@correo.com' autoComplete="email" />
                        {errors.email?.type === 'required' && <span className="error-message">Por favor ingresa tu correo electrónico</span>}
                    </div>

                    <div className='form-group'>
                        <label htmlFor="register-phone">Teléfono</label>
                        <input {...register("phone", { required: true })} id="register-phone" type="tel" placeholder='Tu número de contacto' autoComplete="tel" />
                        {errors.phone?.type === 'required' && <span className="error-message">Por favor ingresa tu teléfono</span>}
                    </div>

                    <div className='form-group'>
                        <label htmlFor="register-address">Dirección</label>
                        <input {...register("address", { required: true })} id="register-address" type="text" placeholder='Tu dirección' autoComplete="street-address" />
                        {errors.address?.type === 'required' && <span className="error-message">Por favor ingresa una dirección</span>}
                    </div>

                    <div className='form-group'>
                        <label htmlFor="register-password">Contraseña</label>
                        <input {...register("password", { required: true, minLength: 8 })} id="register-password" type="password" placeholder='Mínimo 8 caracteres' autoComplete="new-password" />
                        {errors.password?.type === 'required' && <span className="error-message">Por favor ingresa una contraseña</span>}
                        {errors.password?.type === 'minLength' && <span className="error-message">La contraseña debe tener al menos 8 caracteres</span>}
                    </div>

                    <button 
                        className="auth-submit-button"
                        type='submit'
                        disabled={loading || !isValid}
                        >
                        {loading ? <BeatLoader size={10} color="#fff" /> : "Registrarse"}
                    </button>
                </form>
                {response?.message && <div className={`response-message ${response.status === 200 ? 'auth-response--success' : ''}`}>{response.message}</div>}
                <div className="login-link">
                    <p>¿Ya tienes una cuenta? <a href="/">Iniciar sesión</a></p>
                </div>
            </div>
        </AuthLayout>
        );
        } else if (registerSuccess === true) {
            return (
            <AuthLayout>
                <div className="auth-success">
                    <span className="material-symbols-outlined">check_circle</span>
                    <h1>Registro exitoso</h1>
                    <p>Tu cuenta ha sido creada. Te llevaremos al inicio de sesión.</p>
                </div>
            </AuthLayout>
            )
        };
}

export default Register;