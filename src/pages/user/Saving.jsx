import './Saving.css';
import Sidebar from '../../components/Sidebar/Sidebar';

const Saving = () => {

    
    return (
        <div className="saving-container">
            <Sidebar />

            <div className="content-saving">
                <main>
                    <header>
                        <h3>Inversiones</h3>
                    </header>
                    <div className='summary-saving-container'>
                        <h3>Saldo Actual</h3>
                        <section>
                            <div className='summary-balance'>
                                <p>Saldo Total</p>
                                <p>$ 5.000.000</p>
                            </div>
                            <div className='summary-progress'>
                                <p>Progreso</p>
                                <p>75%</p>
                            </div>
                        </section>
                    </div>

                    <div className='history-saving-container'>
                        <div className='history-deposits'>
                        <h3>Historial de depositos</h3>
                            <section>
                                <ul>
                                    <li>Fecha: 01/01/2023 - Monto: $1.000.000</li>
                                    <li>Fecha: 15/01/2023 - Monto: $2.000.000</li>
                                    <li>Fecha: 28/01/2023 - Monto: $1.500.000</li>
                                </ul>
                            </section>
                        </div>

                    <div className='history-reports'>
                        <h3>Reporte Mensual</h3>
                        <section>
                            <div>
                                <p>Aqui va un grafico o reporte mensual de las inversiones</p>
                            </div>
                        </section>
                    </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Saving;