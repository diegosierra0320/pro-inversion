import { useState } from "react";
import Modal from "../../components/Modal/Modal";
import Sidebar from "../../components/Sidebar/Sidebar";
import './Profile.css';
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import ModalSaving from "../../components/Modal/ModalSaving";
import savingServices from "../../services/savingServices";
import { setSaving } from "../../redux/savingSlice";
import creditServices from "../../services/CreditServices";


const Profile = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [isOpenModalSaving, setIsOpenModalSaving] = useState(false);
    const dispatch = useDispatch();
    const savingForm = useForm({ mode: 'all', shouldUnregister: true });
    const creditForm = useForm({ mode: 'all', shouldUnregister: true });

    const { register: registerSaving, handleSubmit: handleSubmitSaving, reset: resetSaving } = savingForm;
    const user = useSelector((state) => state.user.data);
    const { register: registerCredit, handleSubmit: handleSubmitCredit, reset: resetCredit } = creditForm;
    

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
                <main>
                    <header className="profile-header">
                        <div>
                            <span className="profile-eyebrow">Centro financiero</span>
                            <h1>Mi perfil</h1>
                            <p>Consulta tu información personal y gestiona tus productos financieros.</p>
                        </div>
                        <div className="profile-date">
                            <span className="material-symbols-outlined">calendar_today</span>
                            <span>{new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long' })}</span>
                        </div>
                    </header>

                    <div className="profile-content">
                        <section className="profile-section">
                            <div className="profile-section-heading">
                                <div>
                                    <span className="profile-eyebrow">Datos de la cuenta</span>
                                    <h2>Información personal</h2>
                                </div>
                            </div>

                            <div className="profile-card">
                                <div className="profile-card-intro">
                                    <span className="profile-avatar material-symbols-outlined">person</span>
                                    <div>
                                        <strong>{`${user?.name ?? ''} ${user?.last_name ?? ''}`.trim() || 'Usuario'}</strong>
                                        <span>{user?.email || 'Correo no registrado'}</span>
                                    </div>
                                </div>

                                <div className="profile-fields">
                                    <div className="profile-item">
                                        <label className="label" htmlFor="profile-name">Nombres</label>
                                        <input id="profile-name" type="text" defaultValue={user?.name}/>
                                    </div>

                                    <div className="profile-item">
                                        <label className="label" htmlFor="profile-last-name">Apellidos</label>
                                        <input id="profile-last-name" type="text" defaultValue={user?.last_name}/>
                                    </div>

                                    <div className="profile-item">
                                        <label className="label" htmlFor="profile-email">Correo</label>
                                        <input id="profile-email" type="email" defaultValue={user?.email}/>
                                    </div>

                                    <div className="profile-item">
                                        <label className="label" htmlFor="profile-phone">Teléfono</label>
                                        <input id="profile-phone" type="tel" defaultValue={user?.phone}/>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="profile-section">
                            <div className="profile-section-heading">
                                <div>
                                    <span className="profile-eyebrow">Servicios</span>
                                    <h2>Gestiona tus productos</h2>
                                </div>
                            </div>

                            <div className="profile-services">
                                <article className="profile-services-request-card profile-services-request-card--accent">
                                    <span className="profile-service-icon material-symbols-outlined">savings</span>
                                    <div>
                                        <h3>Nueva inversión</h3>
                                        <p>Define una meta y comienza a construir tu ahorro.</p>
                                    </div>
                                    <button className="profile-action" onClick={() => setIsOpenModalSaving(true)}>
                                        <span className="material-symbols-outlined">add</span>
                                        Nueva solicitud
                                    </button>
                                </article>

                                <article className="profile-services-request-card">
                                    <span className="profile-service-icon material-symbols-outlined">account_balance_wallet</span>
                                    <div>
                                        <h3>Solicitar crédito</h3>
                                        <p>Configura el monto y las cuotas que necesitas.</p>
                                    </div>
                                    <button className="profile-action" onClick={() => setIsOpen(true)}>
                                        <span className="material-symbols-outlined">add</span>
                                        Nueva solicitud
                                    </button>
                                </article>
                            </div>
                        </section>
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
                </main>
            </div>
            
        </div>
    )
}

export default Profile;