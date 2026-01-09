
import React from 'react';

const Sidebar = ({ activeTab, setActiveTab, role, name }) => {
    const doctorMenu = [
        { name: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        { name: 'Prescriptions', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
        { name: 'Patients', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' }
    ];

    const pharmacyMenu = [
        { name: 'Live Orders', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
        { name: 'Inventory', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' }
    ];

    const menuItems = role === 'Pharmacy' ? pharmacyMenu : doctorMenu;

    return (
        <div className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col no-print fixed left-0 top-0 z-20">
            <div className="p-6">
                <div className={`flex items-center gap-3 font-black text-2xl tracking-tighter ${role === 'Pharmacy' ? 'text-emerald-600' : 'text-blue-600'}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg ${role === 'Pharmacy' ? 'bg-emerald-600' : 'bg-blue-600'}`}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.628.282a2 2 0 01-1.806 0l-.628-.282a6 6 0 00-3.86-.517l-2.387.477a2 2 0 00-1.022.547l-.318.318a2 2 0 000 2.828l.635.635a2 2 0 002.828 0l.318-.318a2 2 0 00.547-1.022l.477-2.387a6 6 0 00-.517-3.86l-.282-.628a2 2 0 010-1.806l.282-.628a6 6 0 00.517-3.86l-.477-2.387a2 2 0 00-.547-1.022l-.318-.318a2 2 0 00-2.828 0l-.635.635a2 2 0 000 2.828l.318.318z" />
                        </svg>
                    </div>
                    <span>MedScript</span>
                </div>
            </div>
            <nav className="flex-1 px-4 py-2 space-y-1">
                {menuItems.map((item) => (
                    <button
                        key={item.name}
                        onClick={() => setActiveTab(item.name)}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === item.name
                                ? role === 'Pharmacy' ? 'bg-emerald-600 text-white shadow-emerald-100 shadow-md' : 'bg-blue-600 text-white shadow-blue-100 shadow-md'
                                : 'text-slate-500 hover:bg-slate-50'
                            }`}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                        </svg>
                        {item.name}
                    </button>
                ))}
            </nav>
            <div className="p-4 border-t border-slate-100">
                <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-2xl">
                    <img src={`https://ui-avatars.com/api/?name=${name}&background=random`} alt="User" className="w-10 h-10 rounded-full border border-white shadow-sm" />
                    <div className="overflow-hidden text-left">
                        <p className="text-sm font-black text-slate-900 truncate">{name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{role}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
