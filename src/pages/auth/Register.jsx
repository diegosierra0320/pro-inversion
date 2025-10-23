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
            <h1>Crea tu cuenta</h1>
            <p>Unete a nosotros para gestionar tus inversiones y ahorros de forma inteligente</p>
            <div>
                <form className='form-vertical' onSubmit={handleSubmit(submit)}>
                    <div className='form-group'>
                        <input {...register("name", { required: true })} type="text" placeholder='Nombres' name="name" />
                        {errors.name?.type === 'required' && <p>Por favor ingresa tu nombre</p>}
                    </div>

                    <div className='form-group'>
                        <input {...register("last_name", { required: true })} type="text" placeholder='Apellidos' name="last_name" />
                        {errors.last_name?.type === 'required' && <p>Por favor ingresa tus apellidos</p>}
                    </div>

                    <div className='form-group'>
                        <input {...register("email", { required: true })} type="email" placeholder='Correo electronico' name="email" />
                        {errors.email?.type === 'required' && <p>Por favor ingresa tu correo electronico</p>}
                    </div>

                    <div className='form-group'>
                        <input {...register("phone", { required: true })} type="text" placeholder='Telefono' name="phone" />
                        {errors.phone?.type === 'required' && <p>Por favor ingresa tu telefono</p>}
                    </div>

                    <div className='form-group'>
                        <input {...register("address", { required: true })} type="text" placeholder='Direccion' name="address" />
                        {errors.address?.type === 'required' && <p>Por favor ingresa una direccion</p>}
                    </div>

                    <div className='form-group'>
                        <input {...register("password", { required: true, minLength: 8 })} type="password" placeholder='Contraseña' name="password" />
                        {errors.password?.type === 'required' && <p>Por favor ingresa una contraseña</p>}
                        {errors.password?.type === 'minLength' && <p>La contraseña debe tener al menos 8 caracteres</p>}
                    </div>

                    <button 
                        style={{ backgroundColor: isValid ? '#13a4ec' : '#ccc' }} 
                        type='submit'
                        disabled={loading}
                        >
                        {loading ? <BeatLoader size={10} color="#fff" /> : "Registrarse"}
                    </button>
                </form>
                <div className="response-message">{response?.message}</div>
                <div className="login-link">
                    <p>¿Ya tiene una cuenta? <b><a href="/">Iniciar sesión</a></b></p>
                </div>
            </div>
        </AuthLayout>
        );
        } else if (registerSuccess === true) {
            return (
            <AuthLayout>
                <h1>Registro Exitoso</h1>
                <p>Tu cuenta ha sido creada exitosamente.</p>
            </AuthLayout>
            )
        };
}

export default Register;