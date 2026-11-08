import './Modal.css';

const ModalSaving = ({ isOpenModalSaving, onClose, children }) => {

    if (!isOpenModalSaving) return null;

    return (
        <div className="overlay">
            <div className='modal'>
                {children}
                <div className="button-container">
                    <button className="close-btn" onClick={onClose}>Cerrar</button>
                </div>
            </div>
        </div>
    );
}

export default ModalSaving;