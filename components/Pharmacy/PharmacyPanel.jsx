
import React, { useState } from 'react';
import OrderViewScreen from '../Order/OrderViewScreen';

const PharmacyPanel = ({ orders, onUpdateStatus, hospitalInfo }) => {
    const [activeTab, setActiveTab] = useState('Pending');
    const [previewOrderId, setPreviewOrderId] = useState(null);

    const filteredOrders = orders.filter(o => activeTab === 'All' || o.status === activeTab);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'Preparing': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'Ready': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Preview Modal with Mobile Simulation */}
            {previewOrderId && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={() => setPreviewOrderId(null)}></div>

                    <div className="relative z-10 flex flex-col items-center gap-6 max-h-full">
                        <div className="flex gap-4">
                            <button
                                onClick={() => setPreviewOrderId(null)}
                                className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-sm backdrop-blur-md transition-all flex items-center gap-2 border border-white/20"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                Close Preview
                            </button>
                        </div>

                        {/* Phone Mockup */}
                        <div className="relative w-[375px] h-[700px] bg-slate-900 rounded-[3rem] border-8 border-slate-800 shadow-2xl overflow-hidden animate-in zoom-in duration-300">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20"></div>
                            <div className="w-full h-full bg-slate-50 overflow-y-auto">
                                <OrderViewScreen orderId={previewOrderId} hospitalInfo={hospitalInfo} isPreview={true} />
                            </div>
                        </div>

                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Simulated Patient Experience</p>
                    </div>
                </div>
            )}

            {/* Stats Header */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 bg-white p-8 rounded-3xl border border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">Live Prescription Feed</h2>
                            <p className="text-sm text-slate-500 font-medium">Synced with Doctor Terminals</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                        <div className="text-right">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Queue</p>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                                <span className="font-bold text-slate-900">{orders.filter(o => o.status !== 'Rejected').length} Orders</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-emerald-600 p-8 rounded-3xl text-white shadow-xl shadow-emerald-100 flex flex-col justify-center overflow-hidden relative">
                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    <p className="text-xs font-bold text-emerald-100 uppercase tracking-widest mb-1">Status</p>
                    <p className="text-2xl font-black">Connected</p>
                </div>
            </div>

            <div className="flex flex-wrap gap-2">
                {['All', 'Pending', 'Preparing', 'Ready', 'Rejected'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setActiveTab(status)}
                        className={`px-5 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === status
                                ? 'bg-slate-900 text-white shadow-lg'
                                : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
                            }`}
                    >
                        {status}
                        <span className={`ml-2 px-1.5 py-0.5 rounded-md text-[10px] ${activeTab === status ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                            }`}>
                            {status === 'All' ? orders.length : orders.filter(o => o.status === status).length}
                        </span>
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredOrders.length === 0 ? (
                    <div className="col-span-full py-20 bg-white rounded-3xl border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400">
                        <svg className="w-16 h-16 mb-4 opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p className="font-bold text-lg">No orders found in {activeTab}</p>
                    </div>
                ) : (
                    filteredOrders.map((order) => (
                        <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-slate-200 flex flex-col overflow-hidden hover:shadow-xl transition-all group">
                            <div className="p-6 border-b border-slate-100">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <span className="text-xs font-black text-slate-400 uppercase tracking-tighter block mb-1">#{order.id} • {order.timestamp}</span>
                                        <h3 className="text-lg font-black text-slate-900 leading-tight">{order.patient.name}</h3>
                                        <p className="text-xs text-slate-500 font-bold">{order.patient.age}Y • {order.patient.gender}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                </div>

                                {/* Interaction Row - Only Preview button remains */}
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => setPreviewOrderId(order.id)}
                                        className="flex-1 p-3 bg-slate-50 hover:bg-blue-600 text-slate-500 hover:text-white rounded-xl transition-all border border-slate-100 hover:border-blue-600 flex items-center justify-center gap-2 group/btn"
                                        title="Inside Preview"
                                    >
                                        <svg className="w-4 h-4 transition-transform group-hover/btn:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                        <span className="text-xs font-black uppercase tracking-widest">Preview Patient View</span>
                                    </button>
                                </div>
                            </div>

                            <div className="p-6 flex-1 bg-slate-50/40">
                                <div className="space-y-4">
                                    {order.medicines.map((med, idx) => (
                                        <div key={idx} className="flex justify-between items-start">
                                            <div>
                                                <p className="text-sm font-bold text-slate-800">{med.name}</p>
                                                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">{med.dosage} • {med.duration}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 bg-white border-t border-slate-100">
                                {order.status === 'Pending' && (
                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            onClick={() => onUpdateStatus(order.id, 'Rejected')}
                                            className="py-3 rounded-xl border border-red-200 text-red-600 text-sm font-bold hover:bg-red-50 transition-colors"
                                        >
                                            Reject
                                        </button>
                                        <button
                                            onClick={() => onUpdateStatus(order.id, 'Preparing')}
                                            className="py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold shadow-lg shadow-emerald-50 hover:bg-emerald-700 transition-all"
                                        >
                                            Accept
                                        </button>
                                    </div>
                                )}
                                {order.status === 'Preparing' && (
                                    <button
                                        onClick={() => onUpdateStatus(order.id, 'Ready')}
                                        className="w-full py-3 rounded-xl bg-blue-600 text-white text-sm font-bold shadow-lg shadow-blue-50 hover:bg-blue-700 transition-all"
                                    >
                                        Mark Ready & Call Patient
                                    </button>
                                )}
                                {order.status === 'Ready' && (
                                    <div className="text-center py-2 flex items-center justify-center gap-2">
                                        <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-xs font-black text-emerald-600 uppercase tracking-widest">Order Completed</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default PharmacyPanel;
