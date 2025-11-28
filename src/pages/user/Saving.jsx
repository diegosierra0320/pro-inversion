import './Saving.css';
import Sidebar from '../../components/Sidebar/Sidebar';
import { useSelector } from 'react-redux';
import { useMemo } from 'react';
import { Line, ResponsiveContainer, Tooltip, XAxis, Area, AreaChart } from 'recharts';


const clamp = (num, min, max) => Math.max(min, Math.min(max, num));

const Saving = () => {

    const user = useSelector((state) => state.user.data);

    const toDate = (value) => {
        if (!value) return new Date(0);
        if (value instanceof Date) return value;
        if (typeof value === 'number') {
            return new Date(value < 1e12 ? value * 1000 : value);
        }
        return new Date(value);
    };

    //Function to order savings by date
    const sortedSavings = useMemo(() => {
        const all = (user?.savings ?? []).flatMap((s) => s?.savingDTOS ?? []);
        return all
            .map((d) => ({
                ...d,
                _date: toDate(d?.createAT),
            }))
            .sort((a, b) => a._date - b._date);
    }, [user]);
    
    const lastItem = sortedSavings[sortedSavings.length - 1];

    let totalSavings = 0;
    let savingGoal = 0;

    if(user && Array.isArray(user.savings)) {
        for(let i = 0; i < user.savings.length; i++){
        const saving = user.savings[i];

        if(!saving || !Array.isArray(saving.savingDTOS)) continue;

            for(let j = 0; j < saving.savingDTOS.length; j++){
                const dto = saving.savingDTOS[j];
                const amount = Number(dto && dto.amount) || 0;

                totalSavings += amount;
                savingGoal = amount * 11;
            }
        }
    }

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


    const rawProgress = savingGoal > 0 ? (totalSavings / savingGoal * 100) : 0;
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
                        <h3>Saldo Actual</h3>
                        <section>
                            <div className='summary-balance'>
                                <p>Saldo Total</p>
                                <p>
                                    {formatCurrencyEs(totalSavings)}
                                </p>
                            </div>
                            <div className='summary-balance'>
                                <p>Meta de retorno inversion</p>
                                <p>
                                    {formatCurrencyEs(savingGoal)}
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