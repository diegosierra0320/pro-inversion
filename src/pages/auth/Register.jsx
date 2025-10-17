import AuthLayout from "../../layouts/AuthLayout";
import './Register.css';
import userService from "../../services/UserServices";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { BeatLoader } from "react-spinners";

const Register = () => {

    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, formState: {errors, isValid}, reset } = useForm({mode: 'all'});

    const submit = async (data) => {
        setLoading(true);

        try {
            await userService.createUser(data);
            setResponse({message: "Usuario creado exitosamente", status: 200});
            reset();
        } catch (error) {
            setResponse({message: "Error al crear el usuario, intenta nuevamente o contacte al administrador.", status: error.status});
        } finally {
            setLoading(false);
        }
    }


    return (
        <AuthLayout>
            <h1>Crea tu cuenta</h1>
            <p>Unete a nosotros para gestionar tus ahorros de forma inteligente</p>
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
                        <input {...register("password", { required: true })} type="password" placeholder='Contraseña' name="password" />
                        {errors.password?.type === 'required' && <p>Por favor ingresa una contraseña</p>}
                    </div>

                    <button 
                        style={{ backgroundColor: isValid ? '#13a4ec' : '#ccc' }} 
                        type='submit'
                        disabled={loading}
                        >
                        {loading ? <BeatLoader color="#fff" size={10} /> : "Registrarse"}
                    </button>
                </form>
                <div className="response-message">{response?.message}</div>
                <p>
                    ¿Ya tiene una cuenta? <a href="/login">Iniciar sesión</a>
                </p>
            </div>
        </AuthLayout>
    );
}

export default Register;