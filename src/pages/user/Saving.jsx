import './Saving.css';
import Sidebar from '../../components/Sidebar/Sidebar';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useMemo } from 'react';
import { Line, ResponsiveContainer, Tooltip, XAxis, Area, AreaChart } from 'recharts';
import savingServices from '../../services/savingServices';
import { setSaving } from '../../redux/savingSlice';


const clamp = (num, min, max) => Math.max(min, Math.min(max, num));

const toDate = (value) => {
    if (!value) return new Date(0);
    if (value instanceof Date) return value;
    if (typeof value === 'number') {
        return new Date(value < 1e12 ? value * 1000 : value);
    }
    return new Date(value);
};

const Saving = () => {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.user?.data);
    const savingData = useSelector((state) => state.saving?.data) || [];

    useEffect(() => {
        const fetchSavings = async () => {
            if (!user?.id) return;
            try {
                const data = await savingServices.getSavingList(user.id);
                dispatch(setSaving(Array.isArray(data) ? data : []));
            } catch (error){error.message};        
        };
        fetchSavings();
    }, [user?.id, dispatch]);

    //Function to order savings by date
    const sortedSavings = useMemo(() => {
        const all = (savingData ?? []).flatMap((s) => s?.savingInstallments ?? []);
        return all
            .map((d) => ({
                ...d,
                _date: toDate(d?.createAT),
            }))
            .sort((a, b) => a._date - b._date);
    }, [savingData]);

    let lastItem;

    if (sortedSavings.length === 0) {
        lastItem = { createAT: new Date() };
    } else {
        lastItem = sortedSavings[sortedSavings.length - 1];
    }
    
    let totalSavings = 0;
    
    if(savingData && Array.isArray(savingData?.[0]?.savingInstallments)){
        for(let i = 0; i < savingData?.[0]?.savingInstallments.length; i++){
            const data = savingData?.[0]?.savingInstallments[i];
            const amount = Number(data && data.amount) || 0;
            totalSavings += amount;
        };
    };

    const formatCurrencyEs = (amount) => 
        new Intl.NumberFormat("es-CO", {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(amount);


    const formatDateEs = (iso) =>
        new Date(iso).toLocaleDateString("es-CO", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    
    const formatMonthYearEs = (iso) =>
        new Date(iso).toLocaleDateString("es-CO", {
            year: "numeric",
            month: "long",
        }); 

    const formatMonthEs = (iso) =>
        new Date(iso).toLocaleDateString("es-CO", {
            month: "short",
        });

    const rawProgress = savingData?.[0]?.targetAmount > 0 ? (totalSavings / savingData?.[0].targetAmount * 100) : 0;
    const progress = clamp(rawProgress, 0, 100);

    const progressText = `${progress.toFixed(0)}%`;


    return (
        <div className="saving-container">
            <Sidebar />

            <div className="content-saving">
                <main>
                    <header>
                        <h3>Inversiones</h3>
                    </header>
                    <div className='summary-saving-container'>
                        <h3>Progreso de inversion</h3>
                        <section>
                            <div className='summary-balance'>
                                <p>Inversion total a la fecha</p>
                                <p className='summary-balance-text'>
                                    {formatCurrencyEs(totalSavings)}
                                </p>
                            </div>
                            <div className='summary-balance'>
                                <p>Meta de retorno inversion</p>
                                <h5>{savingData?.[0]?.lineName}</h5>
                                <p>
                                    {formatCurrencyEs(savingData?.[0]?.targetAmount || 0)}
                                </p>
                            </div>

                            <div className='summary-progress'>
                                <div className='summary-progress-header'>
                                    <p>Progreso</p>
                                    <p className='summary-progress-percent'>{progressText}</p>
                                </div>

                                <div
                                    className='progress'
                                    role='progressbar'
                                    aria-label='Progreso de la meta de inversion'
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-valuenow={progress}
                                >
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                            </div>

                        </section>
                    </div>

                    <div className='history-saving-container'>
                        <div className='history-deposits'>
                            <h3>Historial de depositos</h3>
                            <div className='table-wrapper'>
                                <table className='table'>
                                    <thead className='table-header'>
                                        <tr>
                                            <th scope='col'>Fecha</th>
                                            <th scope='col' className='align-right'>Monto</th>
                                        </tr>
                                    </thead>

                                    <tbody className='table-body'>
                                        {sortedSavings.map((row) => (
                                                <tr key={row.id ?? `${row._date.getTime()}-${row.amount}`}>
                                                    <td data-label='Fecha'>{formatDateEs(row._date)}</td>
                                                    <td data-label='Monto' className='amount'>+{formatCurrencyEs(Number(row.amount) || 0)}</td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className='history-reports'>
                            <h3>Reporte Mensual</h3>
                            <div className='history-reports-card'>
                                <div className='history-reports-content'>
                                    <p>Progreso de inversion</p>
                                    <p>{formatCurrencyEs(totalSavings)}</p>
                                    <p>{formatMonthYearEs(lastItem.createAT)}</p>
                                </div>

                                <div className='history-reports-chart'>
                                    <ResponsiveContainer width="100%" height={200}>
                                        <AreaChart data={sortedSavings}>
                                            <XAxis 
                                                dataKey="createAT"
                                                interval={'preserveStartEnd'}
                                                axisLine={false}
                                                tickLine={false}
                                                tickFormatter={formatMonthEs}
                                            />
                                            <Tooltip 
                                                formatter={(value) => formatCurrencyEs(value)}
                                                labelFormatter={(label) => formatDateEs(label)}
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="amount"
                                                stroke="transparent"
                                                fill='rgba(70, 69, 69, 0.57)'
                                                fillOpacity={0.3}
                                            />
                                            <Line 
                                                type="monotone" 
                                                dataKey="amount"
                                                stroke="#00AEEF" 
                                                strokeWidth={2}
                                                dot={true}
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>

                            </div>
                        </div>
                    </div>

                </main>
            </div>
        </div>
    );
}

export default Saving;