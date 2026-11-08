import { useState } from "react";
import Modal from "../../components/Modal/Modal";
import Sidebar from "../../components/Sidebar/Sidebar";
import './Profile.css';
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import ModalSaving from "../../components/Modal/ModalSaving";
import savingServices from "../../services/savingServices";
import { setSaving } from "../../redux/savingSlice";
import creditServices from "../../services/CreditServices";


const Profile = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [isOpenModalSaving, setIsOpenModalSaving] = useState(false);
    const savingForm = useForm({ mode: 'all', shouldUnregister: true });
    const creditForm = useForm({ mode: 'all', shouldUnregister: true });

    const { register: registerSaving, handleSubmit: handleSubmitSaving, 
        formState: { errorsSaving, isValid: isValidSaving }, reset: resetSaving } = savingForm;
    const user = useSelector((state) => state.user.data);
    const { register: registerCredit, handleSubmit: handleSubmitCredit, 
        formState: { errorsCredit, isValid: isValidCredit }, reset: resetCredit } = creditForm;
    

    const onSubmitSaving = async (data) => {
        const payload = {
            ...data,
            userId: user?.id,
        };

        setIsOpenModalSaving(false);
        resetSaving();
        try{
            const savingResponse = await savingServices.createSaving(payload);
            dispatch(setSaving(savingResponse));
        }catch(error){ console.log(error); }

    }

    const onSubmitCredit = async (data) => {
        const payloadCredit = {
            ...data,
            userId: user?.id,
        };

        setIsOpen(false);
        resetCredit();

        try{
            const creditResponse = await creditServices.createCredit(payloadCredit);
            console.log(creditResponse);
        } catch(error){ console.log(error); }
    
    }


    return (
        <div className="profile-container">
            <Sidebar />

            <div className="content-profile">
                <h2>Perfil de usuario</h2>
                <section className="profile-card">
                    
                    <div className="section-profile">
                        <h3>Informacion personal</h3>

                        <div className="profile-item">
                            <label className="label">Nombres</label>
                            <input type="text" defaultValue={user?.name}/>
                        </div>

                        <div className="profile-item">
                            <label className="label">Apellidos</label>
                            <input type="text" defaultValue={user?.last_name}/>
                        </div>

                        <div className="profile-item">
                            <label className="label">Correo</label>
                            <input type="text" defaultValue={user?.email}/>
                        </div>

                        <div className="profile-item">
                            <label className="label">Telefono</label>
                            <input type="text" defaultValue={user?.phone}/>
                        </div>

                    </div>

                </section>

                <div className="profile-services-request-card">
                    <p>Nueva inversion</p>
                    <button onClick={() => setIsOpenModalSaving(true)}>+ Nueva Solicitud</button>
                </div>

                <div className="profile-services-request-card">
                    <p>Solicitar Crédito</p>
                    <button onClick={() => setIsOpen(true)}>+ Nueva Solicitud</button>
                </div>

                <ModalSaving isOpenModalSaving={isOpenModalSaving} onClose={() => setIsOpenModalSaving(false) } >
                    <h2>Nueva inversion</h2>

                    <form onSubmit={handleSubmitSaving(onSubmitSaving)} className="modal-form">
                        <div className="modal-item">
                            <label>Meta de retorno de inversion</label>
                            <input {...registerSaving("targetAmount", { required: true })} type="number" placeholder="Ingrese su meta" />
                        </div>

                        <div className="modal-item">
                            <label>Proposito de inversion</label>
                            <input {...registerSaving("lineName", { required: true })} type="text" placeholder="Ingrese su proposito" />
                        </div>

                        <div className="button-container">
                            <button type="submit">Enviar</button>
                        </div>
                    </form>
                </ModalSaving>

                <Modal isOpen={isOpen} onClose={() => setIsOpen(false) }>
                    <h2>Nueva solicitud de credito</h2>

                    <form onSubmit={handleSubmitCredit(onSubmitCredit)} className="modal-form">
                        <div className="modal-item">
                            <label>Monto:</label>
                            <input {...registerCredit("amount", { required: true })} type="number" placeholder="Ingrese monto"/>
                        </div>
                        
                        <div className="modal-item">
                            <label>Numero de cuotas:</label>
                            <input {...registerCredit("totalInstallments", { required: true })} type="number" placeholder="Ingrese numero de cuotas"/>
                        </div>
                        
                        <div className="button-container">
                            <button type="submit">Enviar</button>
                        </div>
                    </form>
                </Modal>

            </div>
            
        </div>
    )
}

export default Profile;