
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Home.css';

const formatCurrency = (amount) => new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
}).format(amount);

const Home = () => {
    const navigate = useNavigate();
    const user = useSelector((state) => state.user?.data);
    const credits = useSelector((state) => state.credit?.data);
    const savings = useSelector((state) => state.saving?.data);

    const dashboard = useMemo(() => {
        const savingPlan = Array.isArray(savings) ? savings[0] : null;
        const installments = savingPlan?.savingInstallments ?? [];
        const totalSaved = installments.reduce((total, installment) => total + (Number(installment?.amount) || 0), 0);
        const target = Number(savingPlan?.targetAmount) || 0;
        const creditList = Array.isArray(credits) ? credits : [];
        const creditBalance = creditList.reduce((total, credit) => (
            total + (credit?.creditInstallments ?? []).reduce(
                (sum, installment) => sum + (Number(installment?.amount) || 0),
                0,
            )
        ), 0);

        return {
            creditBalance,
            creditCount: creditList.length,
            progress: target ? Math.min((totalSaved / target) * 100, 100) : 0,
            target,
            totalSaved,
        };
    }, [credits, savings]);

    const firstName = user?.name?.split(' ')[0] || 'inversionista';

    return (
        <div className="home-container">
            <Sidebar />
            <main className="home-content">
                <header className="home-header">
                    <div>
                        <span className="home-eyebrow">Panel principal</span>
                        <h1>Hola, {firstName}</h1>
                        <p>Este es el estado de tus finanzas hoy.</p>
                    </div>
                    <div className="home-date">
                        <span className="material-symbols-outlined">calendar_today</span>
                        {new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </div>
                </header>

                <section className="home-hero" aria-label="Resumen de inversión">
                    <div>
                        <span className="home-hero-label">Capital invertido</span>
                        <strong>{formatCurrency(dashboard.totalSaved)}</strong>
                        <p>{dashboard.target ? `Meta actual: ${formatCurrency(dashboard.target)}` : 'Crea una meta para comenzar a invertir.'}</p>
                    </div>
                    <button className="home-primary-action" type="button" onClick={() => navigate('/saving')}>
                        <span className="material-symbols-outlined">trending_up</span>
                        Ver inversiones
                    </button>
                </section>

                <section className="home-metrics" aria-label="Indicadores financieros">
                    <article className="home-metric-card">
                        <span className="home-metric-icon home-metric-icon--blue material-symbols-outlined">savings</span>
                        <div>
                            <span>Ahorro acumulado</span>
                            <strong>{formatCurrency(dashboard.totalSaved)}</strong>
                        </div>
                    </article>
                    <article className="home-metric-card">
                        <span className="home-metric-icon home-metric-icon--orange material-symbols-outlined">credit_card</span>
                        <div>
                            <span>Saldo de créditos</span>
                            <strong>{formatCurrency(dashboard.creditBalance)}</strong>
                        </div>
                    </article>
                    <article className="home-metric-card">
                        <span className="home-metric-icon home-metric-icon--green material-symbols-outlined">description</span>
                        <div>
                            <span>Solicitudes activas</span>
                            <strong>{dashboard.creditCount}</strong>
                        </div>
                    </article>
                </section>

                <section className="home-lower-grid">
                    <article className="home-progress-card">
                        <div className="home-section-heading">
                            <div>
                                <span className="home-eyebrow">Objetivo de inversión</span>
                                <h2>{dashboard.target ? 'Tu progreso avanza bien' : 'Aún no tienes una meta'}</h2>
                            </div>
                            <strong>{Math.round(dashboard.progress)}%</strong>
                        </div>
                        <div className="home-progress-track" role="progressbar" aria-label="Avance de la meta de inversión" aria-valuemin="0" aria-valuemax="100" aria-valuenow={dashboard.progress}>
                            <span style={{ width: `${dashboard.progress}%` }} />
                        </div>
                        <div className="home-progress-values">
                            <span>{formatCurrency(dashboard.totalSaved)} acumulado</span>
                            <span>{formatCurrency(dashboard.target)} meta</span>
                        </div>
                        <button className="home-text-action" type="button" onClick={() => navigate('/saving')}>
                            Gestionar inversión <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </article>

                    <article className="home-actions-card">
                        <span className="home-eyebrow">Acciones rápidas</span>
                        <h2>¿Qué necesitas hacer?</h2>
                        <button type="button" onClick={() => navigate('/saving')}>
                            <span className="home-action-icon material-symbols-outlined">add_chart</span>
                            <span><strong>Registrar inversión</strong><small>Actualiza tu progreso</small></span>
                            <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                        <button type="button" onClick={() => navigate('/credits')}>
                            <span className="home-action-icon material-symbols-outlined">account_balance</span>
                            <span><strong>Consultar créditos</strong><small>Revisa tus solicitudes</small></span>
                            <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                    </article>
                </section>
            </main>
        </div>
    );
};

export default Home;