import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import Sidebar from "../../components/Sidebar/Sidebar";
import './Credits.css';
import Modal from "../../components/Modal/Modal";
import creditServices from "../../services/CreditServices";
import { setCredit } from "../../redux/creditSlice";


const getStatusClassName = (status) => {
    const normalizedStatus = String(status ?? '')
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

    switch (normalizedStatus) {
        case 'pendiente':
            return 'status-badge status-badge--pending';
        case 'rechazado':
            return 'status-badge status-badge--rejected';
        case 'aprobado':
            return 'status-badge status-badge--approved';
        default:
            return 'status-badge';
    }
};

const getPaymentStatusClassName = (status) => {
    switch (String(status ?? '').trim().toUpperCase()) {
        case 'PAGADO':
            return 'status-badge status-badge--approved';
        case 'VENCIDO':
            return 'status-badge status-badge--rejected';
        case 'AL_DIA':
            return 'status-badge status-badge--pending';
        default:
            return 'status-badge';
    }
};

const formatPaymentStatus = (status) =>
    String(status ?? 'Sin estado').replaceAll('_', ' ');


const toDate = (value) => {
    if (!value) return null;
    if (value instanceof Date) return value;
    if (typeof value === 'number') {
        return new Date(value < 1e12 ? value * 1000 : value);
    }
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
};

const Credits = () => {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.user.data);
    const creditData = useSelector((state) => state.credit?.data);
    const [isOpen, setIsOpen] = useState(false);
    const { register: registerCredit, handleSubmit: handleSubmitCredit, reset } = useForm({mode: 'all'});


    useEffect(() => {
        const fetchCredits = async () => {
            if (!user?.id) return;
            try {
                const data = await creditServices.getCreditList(user.id);
                dispatch(setCredit(Array.isArray(data) ? data : []));                
            } catch (error){error.message};
        };
        fetchCredits();
    }, [user?.id, dispatch]);

    //console.log(creditData);
    
    const totalPendingBalance = useMemo(
        () => (Array.isArray(creditData) ? creditData : []).reduce((total, credit) => {
            const pendingAmount = Number(credit.pending_amount);
            return total + (Number.isFinite(pendingAmount) ? pendingAmount : 0);
        }, 0),
        [creditData]
    );

    const formatDateEs = (value) => {
        if (!value) return 'Sin fecha';

        let date;
        if (Array.isArray(value) && value.length >= 3) {
            date = new Date(value[0], value[1] - 1, value[2]);
        } else if (typeof value === 'string') {
            const localDateMatch = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
            const colombianDateMatch = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

            if (localDateMatch) {
                date = new Date(localDateMatch[1], localDateMatch[2] - 1, localDateMatch[3]);
            } else if (colombianDateMatch) {
                date = new Date(colombianDateMatch[3], colombianDateMatch[2] - 1, colombianDateMatch[1]);
            } else {
                date = new Date(value);
            }
        } else {
            date = new Date(value);
        }

        if (Number.isNaN(date.getTime())) return 'Sin fecha';

        return date.toLocaleDateString("es-CO", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    const formatMonthEs = (iso) =>
        new Date(iso).toLocaleDateString("es-CO", {
            month: "long",
        });

    const formatCurrencyEs = (amount) =>
        new Intl.NumberFormat("es-CO", {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(amount);


    const sortedCredits = useMemo(() => {
        const all = Array.isArray(creditData) ? creditData : [];
        return all
            .map((d) => ({
                ...d,
                _date: toDate(d?.request_date),
                _nextPaymentDate: toDate(d?.next_payment_date ?? d?.nextPaymentDate),
            }))
            .sort((b, a) => a._date - b._date);
    }, [creditData]);

    const activeCreditsCount = useMemo(
        () => sortedCredits.filter((credit) => String(credit.status ?? '')
            .trim()
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') === 'aprobado').length,
        [sortedCredits]
    );

    const nextPaymentDate = useMemo(() => {
        const now = new Date();

        return sortedCredits.reduce((closestDate, credit) => {
            const paymentDate = credit._nextPaymentDate;
            if (!paymentDate || paymentDate < now) return closestDate;
            if (!closestDate || paymentDate < closestDate) return paymentDate;
            return closestDate;
        }, null);
    }, [sortedCredits]);

    const paymentRows = useMemo(() => sortedCredits.flatMap((row) => row.creditInstallments || []), [sortedCredits]);

    const onSubmitCredit = async (data) => {
        const payloadCredit = {
            ...data,
            userId: user?.id,
        };

        setIsOpen(false);
        reset();
        try{
            const creditResponse = await creditServices.createCredit(payloadCredit);
            console.log(creditResponse);
        } catch(error){ console.log(error); }
    }


    return (
        <div className="credits-container">
            <Sidebar />

            <div className="content-credits">
                <main>
                    <header className="credits-header">
                        <div>
                            <span className="eyebrow">Centro financiero</span>
                            <h1>Mis créditos</h1>
                            <p>Consulta tus solicitudes y mantén el control de tus pagos.</p>
                        </div>
                        <div className="header-date">
                            <span className="material-symbols-outlined">calendar_today</span>
                            <span>{new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long' })}</span>
                        </div>
                    </header>

                    <div className="credit-content-container">
                        <section className="credit-overview" aria-label="Resumen de créditos">
                            <div className="overview-card overview-card--accent">
                                <span className="overview-icon material-symbols-outlined">account_balance_wallet</span>
                                <div>
                                    <span className="overview-label">Saldo pendiente credito</span>
                                    <strong>{formatCurrencyEs(totalPendingBalance)}</strong>
                                </div>
                            </div>
                            <div className="overview-card">
                                <span className="overview-icon material-symbols-outlined">description</span>
                                <div>
                                    <span className="overview-label">Creditos Activos</span>
                                    <strong>{activeCreditsCount}</strong>
                                </div>
                            </div>
                            <div className="overview-card">
                                <span className="overview-icon material-symbols-outlined">event_upcoming</span>
                                <div>
                                    <span className="overview-label">Próximo vencimiento</span>
                                    <strong>{nextPaymentDate ? formatDateEs(nextPaymentDate) : 'Sin pagos'}</strong>
                                </div>
                            </div>
                        </section>

                        <section className="credit-request-card">
                            <div>
                                <span className="eyebrow">¿Necesitas liquidez?</span>
                                <h2>Solicita un nuevo crédito</h2>
                                <p>Configura el monto y el número de cuotas que necesitas.</p>
                            </div>
                            <button className="primary-action" onClick={() => setIsOpen(true)}>
                                <span className="material-symbols-outlined">add</span>
                                Nueva solicitud
                            </button>
                        </section>

                        <section className="credit-section">
                            <div className="section-heading">
                                <div>
                                    <span className="eyebrow">Actividad reciente</span>
                                    <h2>Historial de solicitudes</h2>
                                </div>
                                <span className="section-count">{sortedCredits.length} registros</span>
                            </div>

                            <div className="credit-status-card">
                                <div className="table-wrapper-request">
                                    <table className="table-status">
                                        <thead className="table-header-status">
                                            <tr>
                                                <th>ID crédito</th>
                                                <th>Estado</th>
                                                <th>Fecha solicitud</th>
                                                <th>Valor crédito</th>
                                                <th>Cuotas totales</th>
                                                <th>Saldo pendiente</th>
                                                <th>Cuotas pendientes</th>
                                                <th>Fecha próxima cuota</th>
                                                <th>Estado del pago</th>
                                            </tr>
                                        </thead>
                                        <tbody className="table-body-status">
                                            {sortedCredits.length ? sortedCredits.map((row) => (
                                                <tr key={row.id ?? `${row.request_date}-${row.amount}`}>
                                                    <td data-label="ID crédito"><strong>#{row.id}</strong></td>
                                                    <td data-label="Estado"><span className={getStatusClassName(row.status)}>{row.status}</span></td>
                                                    <td data-label="Fecha solicitud">{formatDateEs(row.request_date)}</td>
                                                    <td data-label="Valor crédito">{formatCurrencyEs(row.amount)}</td>
                                                    <td data-label="Cuotas totales">{row.total_installments}</td>
                                                    <td data-label="Saldo pendiente">{formatCurrencyEs(row.pending_amount)}</td>
                                                    <td data-label="Cuotas pendientes">{row.installments_pending}</td>
                                                    <td data-label="Fecha próxima cuota">{formatDateEs(row._nextPaymentDate)}</td>
                                                    <td data-label="Estado del pago"><span className={getPaymentStatusClassName(row.payment_status)}>{formatPaymentStatus(row.payment_status)}</span></td>
                                                </tr>
                                            )) : (
                                                <tr><td className="empty-state" colSpan="9"><span className="material-symbols-outlined">inbox</span><strong>Aún no tienes solicitudes</strong><span>Cuando solicites un crédito, aparecerá aquí.</span></td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </section>

                        <section className="credit-section">
                            <div className="section-heading">
                                <div>
                                    <span className="eyebrow">Control mensual</span>
                                    <h2>Seguimiento de pagos</h2>
                                </div>
                            </div>
                            <div className="credit-paids-card">
                                <div className="table-wrapper-paids">
                                    <table className="table-paids">
                                        <thead className="table-header-paids">
                                            <tr><th>ID crédito</th><th>Mes</th><th>Fecha último pago</th><th>Monto</th></tr>
                                        </thead>
                                        <tbody className="table-body-paids">
                                            {paymentRows.length ? paymentRows.map((creditInstallment, index) => (
                                                <tr key={`${creditInstallment.creditLineId}-${index}`}>
                                                    <td data-label="ID crédito"><strong>#{creditInstallment.creditLineId}</strong></td>
                                                    <td data-label="Mes">{formatMonthEs(creditInstallment.createdAT)}</td>
                                                    <td data-label="Fecha último pago">{formatDateEs(creditInstallment.createdAT)}</td>
                                                    <td data-label="Monto">{formatCurrencyEs(creditInstallment.amount)}</td>
                                                </tr>
                                            )) : <tr><td className="empty-state empty-state--small" colSpan="4"><span className="material-symbols-outlined">payments</span><span>Todavía no hay pagos registrados.</span></td></tr>}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </section>
                        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
                            <h2>Nueva Solicitud de Crédito</h2>

                            <form onSubmit={handleSubmitCredit(onSubmitCredit)} className="modal-form">
                                <div className="modal-item">
                                    <label>Monto:</label>
                                    <input {...registerCredit("amount", { required: true })} type="number" placeholder="Ingrese monto"/>
                                </div>
                                
                                <div className="modal-item">
                                    <label>Numero de cuotas:</label>
                                    <input {...registerCredit("total_installments", { required: true })} type="number" placeholder="Ingrese numero de cuotas"/>
                                </div>
                                
                                <div className="button-container">
                                    <button type="submit">Enviar</button>
                                </div>
                            </form>
                        </Modal>

                    </div>
                </main>
            </div>
        </div>
    );
}

export default Credits;