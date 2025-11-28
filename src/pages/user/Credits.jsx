import Sidebar from "../../components/Sidebar/Sidebar";
import './Credits.css';

const Credits = () => {

    return (
        <div className="credits-container">
            <Sidebar />

            <div className="content-credits">
                <main>
                    <header>
                        <h3>Creditos</h3>
                    </header>

                    <div className="credit-content-container">
                        <div className="credit-request-card">
                            <p>Solicitar Crédito</p>
                            <button>+ Nueva Solicitud</button>
                        </div>

                        <div className="credit-status-card">
                            <p>Estado de Solicitudes</p>
                            <div className="table-wrapper-request">
                                <table className="table-status">
                                    <thead className="table-header-status">
                                        <tr>
                                            <th>Fecha</th>
                                            <th>Monto</th>
                                            <th>Estado</th>
                                            <th>Acciones</th>
                                        </tr>
                                    </thead>

                                    <tbody className="table-body-status">
                                        <tr>
                                            <td data-label='Fecha'>15/03/2024</td>
                                            <td data-label='Monto'>$ 500.000</td>
                                            <td data-label='Estado'>Aprobado</td>
                                            <td data-label='Acciones'>Ver detalles</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="credit-paids-card">
                            <p>Seguimiento de Pagos</p>
                            <div className="table-wrapper-paids">
                                <table className="table-paids">
                                    <thead className="table-header-paids">
                                        <tr>
                                            <th>Mes</th>
                                            <th>Fecha de vencimiento</th>
                                            <th>Monto</th>
                                            <th>Estado</th>
                                        </tr>
                                    </thead>

                                    <tbody className="table-body-paids">
                                        <tr>
                                            <td data-label="Mes">Abril</td>
                                            <td data-label="Fecha de vencimiento">15/04/2024</td>
                                            <td data-label="Monto">$ 100.000</td>
                                            <td data-label="Estado">Pendiente</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
}

export default Credits;