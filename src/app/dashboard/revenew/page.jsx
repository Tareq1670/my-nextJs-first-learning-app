
const RevenueSection = () => {
    const stats = [
        { id: 1, label: 'Total Revenue', value: '$45,231.89', change: '+20.1%', trend: 'up' },
        { id: 2, label: 'Subscriptions', value: '+2,350', change: '+180.1%', trend: 'up' },
        { id: 3, label: 'Active Users', value: '12,234', change: '+19%', trend: 'up' },
        { id: 4, label: 'Churn Rate', value: '2.4%', change: '-4.1%', trend: 'down' },
    ];

    return (
        <section className="py-10 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="mb-10 space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight text-base-content">Financial <span className="text-primary">Overview</span></h2>
                    <p className="text-base-content/70">Monitor real-time revenue and growth analytics.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="md:col-span-2 row-span-2 p-8 rounded-3xl bg-base-100 border border-base-300 shadow-xl flex flex-col justify-between overflow-hidden relative group">
                        <div className="relative z-10">
                            <p className="text-sm font-medium text-base-content/60 uppercase tracking-widest">Growth Analytics</p>
                            <h3 className="text-5xl font-bold mt-4">$128.4k</h3>
                            <p className="text-success text-sm font-semibold mt-2">↑ 12% increase</p>
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-500"></div>
                        <div className="mt-12 h-32 flex items-end gap-2">
                            {[40, 70, 45, 90, 65, 80, 95].map((h, i) => (
                                <div key={i} className="flex-1 bg-primary/20 rounded-t-lg transition-all duration-300 hover:bg-primary" style={{ height: `${h}%` }}></div>
                            ))}
                        </div>
                    </div>

                    {stats.map((stat) => (
                        <div key={stat.id} className="p-6 rounded-3xl bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow">
                            <p className="text-sm text-base-content/60 font-medium">{stat.label}</p>
                            <div className="flex items-end justify-between mt-4">
                                <h4 className="text-2xl font-bold">{stat.value}</h4>
                                <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trend === 'up' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>{stat.change}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RevenueSection;