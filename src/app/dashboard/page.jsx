import React from 'react';

const DashboardPage = () => {
    const today = new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-base-content">
                        Welcome back, <span className="text-primary">Tariqul</span> 👋
                    </h1>
                    <p className="text-base-content/60 font-medium">{today}</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn btn-ghost bg-base-200 rounded-2xl shadow-sm border-base-300">Generate Report</button>
                    <button className="btn btn-primary rounded-2xl shadow-lg shadow-primary/20">+ New Project</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-3 p-8 rounded-[2rem] bg-gradient-to-br from-base-100 to-base-200 border border-base-300 shadow-sm relative overflow-hidden group">
                    <div className="relative z-10">
                        <div className="badge badge-outline badge-sm mb-4">Active Project</div>
                        <h3 className="text-2xl font-bold mb-2">Zava Library Management</h3>
                        <p className="text-base-content/60 max-w-md mb-6">Currently optimizing backend routes and implementing secure authentication.</p>
                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-3">
                                <div className="avatar placeholder border-2 border-base-100 rounded-full">
                                    <div className="bg-neutral text-neutral-content w-8"><span>T</span></div>
                                </div>
                                <div className="avatar placeholder border-2 border-base-100 rounded-full">
                                    <div className="bg-primary text-primary-content w-8"><span>+2</span></div>
                                </div>
                            </div>
                            <span className="text-xs font-bold text-base-content/40 uppercase tracking-widest">Team Syncing</span>
                        </div>
                    </div>
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-500"></div>
                </div>

                <div className="p-8 rounded-[2rem] bg-neutral text-neutral-content flex flex-col justify-between shadow-xl">
                    <div className="text-sm opacity-60 font-bold uppercase tracking-widest">System Health</div>
                    <div className="py-4">
                        <h4 className="text-4xl font-bold text-success">99.9%</h4>
                        <p className="text-xs opacity-50 mt-1">Uptime this month</p>
                    </div>
                    <div className="w-full bg-neutral-focus rounded-full h-1.5 mt-2">
                        <div className="bg-success h-1.5 rounded-full w-[99%]"></div>
                    </div>
                </div>

                <div className="md:col-span-2 p-8 rounded-[2rem] bg-base-100 border border-base-300 shadow-sm flex flex-col justify-between hover:border-primary/50 transition-colors">
                    <div className="flex justify-between items-start">
                        <div>
                            <h4 className="text-lg font-bold">Database Activity</h4>
                            <p className="text-sm text-base-content/50">Real-time collections sync</p>
                        </div>
                        <div className="p-3 bg-primary/10 text-primary rounded-2xl">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
                        </div>
                    </div>
                    <div className="mt-8 flex items-baseline gap-2">
                        <span className="text-4xl font-black">2,482</span>
                        <span className="text-xs font-bold text-success">▲ 12%</span>
                    </div>
                </div>

                <div className="md:col-span-2 p-8 rounded-[2rem] bg-base-100 border border-base-300 shadow-sm">
                    <h4 className="text-lg font-bold mb-4">Current Stack Focus</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-base-200 rounded-2xl border border-base-300 text-center">
                            <p className="text-[10px] font-bold uppercase opacity-40">Frontend</p>
                            <p className="text-sm font-bold">Next.js 14</p>
                        </div>
                        <div className="p-4 bg-base-200 rounded-2xl border border-base-300 text-center">
                            <p className="text-[10px] font-bold uppercase opacity-40">Backend</p>
                            <p className="text-sm font-bold">Node.js API</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;