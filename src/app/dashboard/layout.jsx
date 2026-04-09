import Link from "next/link";

const Layout = ({ children }) => {
    return (
        <div className="drawer lg:drawer-open font-sans">
            <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
            
            {/* Main Content Area */}
            <div className="drawer-content flex flex-col bg-base-100">
                {/* Mobile Navbar Header */}
                <div className="lg:hidden w-full flex items-center p-4 bg-base-200/50 backdrop-blur-md sticky top-0 z-20">
                    <label
                        htmlFor="my-drawer-3"
                        className="btn btn-ghost btn-square drawer-button"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-6 h-6 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                    </label>
                    <span className="ml-4 font-bold text-xl tracking-tight">Admin<span className="text-primary">Panel</span></span>
                </div>

                {/* Page Content */}
                <main className="p-6 md:p-10 min-h-screen">
                    {children}
                </main>
            </div>

            {/* Sidebar */}
            <div className="drawer-side z-30">
                <label
                    htmlFor="my-drawer-3"
                    aria-label="close sidebar"
                    className="drawer-overlay"
                ></label>
                
                <div className="menu p-6 w-80 min-h-full bg-base-200 border-r border-base-300 flex flex-col">
                    {/* Sidebar Brand/Logo */}
                    <div className="mb-10 px-4">
                        <h1 className="text-2xl font-black italic tracking-tighter">
                            DASH<span className="text-primary">BOARD</span>
                        </h1>
                        <p className="text-xs text-base-content/50 font-medium mt-1">MANAGEMENT SYSTEM</p>
                    </div>

                    {/* Menu Links */}
                    <ul className="space-y-2 flex-1">
                        <li className="menu-title text-base-content/40 text-xs font-bold uppercase tracking-widest mb-2">Main Menu</li>
                        
                        <li>
                            <Link href="/dashboard" className="flex items-center gap-4 py-3 px-4 rounded-xl hover:bg-primary hover:text-primary-content transition-all duration-200 group">
                                <span className="text-lg">📊</span>
                                <span className="font-medium">Dashboard Overview</span>
                            </Link>
                        </li>
                        
                        <li>
                            <Link href="/dashboard/profile" className="flex items-center gap-4 py-3 px-4 rounded-xl hover:bg-primary hover:text-primary-content transition-all duration-200 group">
                                <span className="text-lg">👤</span>
                                <span className="font-medium">Profile</span>
                            </Link>
                        </li>

                        <li>
                            <Link href="/dashboard/revenew" className="flex items-center gap-4 py-3 px-4 rounded-xl hover:bg-primary hover:text-primary-content transition-all duration-200 group">
                                <span className="text-lg">💰</span>
                                <span className="font-medium">Revenue</span>
                            </Link>
                        </li>

                        <li>
                            <Link href="/dashboard/database" className="flex items-center gap-4 py-3 px-4 rounded-xl hover:bg-primary hover:text-primary-content transition-all duration-200 group">
                                <span className="text-lg">📁</span>
                                <span className="font-medium">Database</span>
                            </Link>
                        </li>
                    </ul>

                    {/* Bottom Profile/Logout Section (Optional) */}
                    <div className="mt-auto pt-6 border-t border-base-300">
                        <div className="flex items-center gap-3 p-2 bg-base-100 rounded-2xl border border-base-300">
                            <div className="avatar placeholder">
                                <div className="bg-neutral text-neutral-content rounded-xl w-10">
                                    <span>T</span>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm font-bold leading-none">Tariqul Islam</p>
                                <p className="text-[10px] text-base-content/50 mt-1 uppercase">Admin Access</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Layout;