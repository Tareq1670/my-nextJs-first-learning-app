import Image from "next/image";

export const metadata = {
    title: "ZAVA Systems | Enterprise Full-Stack Solutions",
    description: "High-performance software engineering and digital transformation strategies powered by Next.js and MERN stack.",
};

const HomePage = () => {
    const enterpriseMetrics = [
        { id: 1, label: 'Pixel-Perfect Releases', value: '28+' },
        { id: 2, label: 'API Endpoints Managed', value: '1,200+' },
        { id: 3, label: 'Build Efficiency Status', value: '98%' },
        { id: 4, label: 'Service Uptime Monitor', value: '99.9%' },
    ];

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-base-200/40 font-sans dark:bg-black animate-in fade-in duration-700">
            <main className="flex flex-1 w-full max-w-7xl flex-col items-center justify-between py-12 px-6 bg-white dark:bg-black sm:items-start space-y-12">
                
                {/* --- 01. Corporate Hero Section --- */}
                <header className="w-full grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                    <div className="md:col-span-12 p-10 rounded-[2.5rem] bg-base-100 dark:bg-neutral/40 border border-base-300 dark:border-base-content/10 shadow-lg relative overflow-hidden group">
                        
                        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/15 transition-all duration-500"></div>
                        
                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-8 items-center">
                            
                            <div className="md:col-span-1 flex flex-col justify-center items-center text-center">
                                <div className="avatar placeholder mb-3">
                                    <div className="bg-primary text-primary-content rounded-xl w-16">
                                        <span className="text-3xl font-black">T</span>
                                    </div>
                                </div>
                                <h1 className="text-xl font-black tracking-tighter text-base-content">Tariqul<span className="text-primary">.dev</span></h1>
                                <p className="text-[10px] uppercase font-bold text-base-content/40 tracking-widest mt-1">Enterprise Dev v1.2</p>
                            </div>

                            <div className="md:col-span-3 space-y-5">
                                <div className="badge badge-primary font-bold badge-sm uppercase tracking-widest text-[9px] px-3 py-2.5 shadow-sm shadow-primary/20">Enterprise Engineer</div>
                                <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none text-base-content">
                                    Tariqul Islam <span className="text-primary">Develops</span> High-Impact Digital Infrastructure.
                                </h2>
                                <p className="text-base-content/70 max-w-2xl text-base md:text-lg leading-relaxed">
                                    Crafting high-performance web applications and empathetic digital experiences using a modern Next.js and MERN stack toolkit for scalable systems.
                                
                                </p>
                                <div className="flex flex-wrap items-center gap-3 pt-6">
                                    <button className="btn btn-primary btn-md rounded-xl px-10 shadow-lg shadow-primary/30">Connect Now</button>
                                    <button className="btn btn-ghost btn-sm text-base-content hover:bg-base-200">View Services →</button>
                                </div>
                            </div>

                        </div>
                    </div>
                </header>

                {/* --- 02. Unified Corporate Metric Bar --- */}
                <div className="w-full p-10 rounded-[2rem] bg-base-100 dark:bg-neutral/40 border border-base-300 dark:border-base-content/10 shadow-inner flex flex-col items-center">
                    <p className="text-xs font-bold text-base-content/40 uppercase tracking-widest mb-10">Trusted Global Metrics</p>
                    <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 divide-x-0 md:divide-x divide-base-300 dark:divide-base-content/10">
                        {enterpriseMetrics.map((item) => (
                            <div key={item.id} className="flex flex-col items-center text-center md:pl-6 first:pl-0">
                                <h3 className="text-6xl font-black text-primary tracking-tighter">{item.value}</h3>
                                <p className="text-sm font-semibold text-base-content/70 mt-3">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- 03. High-Performance Architecture Preview --- */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="relative z-10 overflow-hidden rounded-[2.5rem] border border-base-300 dark:border-base-content/10 shadow-xl group aspect-video">
                        <Image
                            src="https://i.pinimg.com/736x/1d/e5/29/1de52947cf871b610fb4276053dd137f.jpg" 
                            alt="Enterprise MERN Architecture Preview"
                            fill 
                            priority 
                            sizes="(max-w-7xl) 100vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-4 left-4 p-3 bg-white/50 dark:bg-black/50 backdrop-blur-md rounded-2xl border border-white/20 dark:border-base-content/10 text-[10px] font-black uppercase shadow-sm text-base-content">
                            Database Health Status: 99.9% Up ⚡
                        </div>
                    </div>
                    
                    <div className="p-10 rounded-[2.5rem] bg-base-100 border border-base-300 dark:border-base-content/10 shadow-sm flex flex-col justify-center">
                        <div className="p-3 bg-primary/10 text-primary rounded-2xl w-14 h-14 flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <h3 className="text-3xl font-black tracking-tight mb-3 text-base-content">Optimized Stack Architecture</h3>
                        <p className="text-sm text-base-content/60 leading-relaxed max-w-md">
                            Ensuring seamless database interactions and building secure, scalable backend APIs for Zava Library Management. Track full system performance metrics via the integrated dashboard.
                        </p>
                        <button className="btn btn-outline btn-sm rounded-xl px-6 mt-8 w-fit">Request full report</button>
                    </div>
                </div>

                {/* --- Corporate Footer --- */}
                <footer className="w-full mt-auto py-10 border-t border-base-300 dark:border-base-content/10 text-center text-[10px] font-bold uppercase tracking-widest text-base-content/40">
                    © 2026 Tariqul Islam. All Rights Reserved. Enterprise Dev v1.2
                </footer>

            </main>
        </div>
    );
};

export default HomePage;