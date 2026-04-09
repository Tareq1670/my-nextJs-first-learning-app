

const DatabaseSection = () => {
    const collections = [
        { id: 1, name: 'Users', count: '1,240', size: '12 MB', status: 'Healthy' },
        { id: 2, name: 'Projects', count: '45', size: '4.5 MB', status: 'Syncing' },
        { id: 3, name: 'Transactions', count: '8,902', size: '128 MB', status: 'Healthy' },
        { id: 4, name: 'Zava_Books', count: '312', size: '1.2 MB', status: 'Healthy' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-black tracking-tight">Database <span className="text-primary">Management</span></h2>
                    <p className="text-base-content/60">Manage your MongoDB collections and data clusters.</p>
                </div>
                <div className="join w-full md:w-auto">
                    <input className="input input-bordered join-item w-full md:w-64 rounded-2xl" placeholder="Search collections..."/>
                    <button className="btn btn-primary join-item rounded-2xl px-6">Search</button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {collections.map((col) => (
                    <div key={col.id} className="p-6 rounded-3xl bg-base-100 border border-base-300 shadow-sm hover:border-primary/40 transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-base-200 rounded-xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>
                            </div>
                            <div className={`badge badge-sm ${col.status === 'Healthy' ? 'badge-success' : 'badge-warning'} badge-outline`}>{col.status}</div>
                        </div>
                        <h3 className="font-bold text-lg">{col.name}</h3>
                        <p className="text-xs text-base-content/50 uppercase font-bold tracking-widest mt-1">{col.count} Documents</p>
                    </div>
                ))}
            </div>

            <div className="rounded-[2rem] bg-base-100 border border-base-300 overflow-hidden shadow-sm">
                <div className="p-6 border-b border-base-300 bg-base-200/30 flex justify-between items-center">
                    <h3 className="font-bold">Recent Operations</h3>
                    <button className="btn btn-ghost btn-sm text-primary">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr className="text-base-content/50 border-base-300">
                                <th>Collection</th>
                                <th>Operation</th>
                                <th>Execution Time</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-base-300">
                                <td className="font-bold">Zava_Books</td>
                                <td><span className="badge badge-ghost">INSERT_ONE</span></td>
                                <td className="font-mono text-xs">42ms</td>
                                <td><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-success"></div> Success</div></td>
                            </tr>
                            <tr className="border-base-300">
                                <td className="font-bold">Users</td>
                                <td><span className="badge badge-ghost text-primary">UPDATE_MANY</span></td>
                                <td className="font-mono text-xs">112ms</td>
                                <td><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-success"></div> Success</div></td>
                            </tr>
                            <tr className="border-base-300">
                                <td className="font-bold">Transactions</td>
                                <td><span className="badge badge-ghost">FIND</span></td>
                                <td className="font-mono text-xs">12ms</td>
                                <td><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-success"></div> Success</div></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DatabaseSection;