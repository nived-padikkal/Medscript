
import React, { useEffect, useState } from 'react';
import { supabase } from '../../services/supabaseClient';

const OrderViewScreen = ({ orderId, hospitalInfo, isPreview = false }) => {
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [paymentStep, setPaymentStep] = useState('selection');

    useEffect(() => {
        const fetchOrder = async () => {
            const { data, error } = await supabase
                .from('orders')
                .select(`
          *,
          patients (*),
          order_medicines (*)
        `)
                .eq('id', orderId)
                .single();

            if (!error && data) {
                setOrder({
                    id: data.id,
                    patient: {
                        id: data.patients.id,
                        name: data.patients.name,
                        age: data.patients.age,
                        gender: data.patients.gender,
                        bloodGroup: data.patients.blood_group,
                        phone: data.patients.phone
                    },
                    medicines: data.order_medicines.map((m) => ({
                        name: m.medicine_name,
                        dosage: m.dosage,
                        duration: m.duration,
                        instruction: m.instruction
                    })),
                    status: data.status,
                    timestamp: data.timestamp,
                    prepTimeMinutes: data.prep_time_minutes,
                    doctorName: data.doctor_name
                });
            }
            setLoading(false);
        };

        fetchOrder();
    }, [orderId]);

    const handleOnlinePayment = () => {
        if (isPreview) return;
        setPaymentStep('processing');
        setTimeout(() => {
            setPaymentStep('success');
        }, 2000);
    };

    if (loading) return (
        <div className={`flex items-center justify-center bg-slate-50 ${isPreview ? 'h-full' : 'min-h-screen'}`}>
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
        </div>
    );

    if (!order) return (
        <div className={`flex items-center justify-center bg-slate-50 p-8 ${isPreview ? 'h-full' : 'min-h-screen'}`}>
            <div className="text-center p-8 bg-white rounded-3xl shadow-xl border border-slate-200 w-full max-w-sm">
                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                </div>
                <h2 className="text-xl font-black text-slate-900 mb-2">Order Missing</h2>
                <p className="text-sm text-slate-500 leading-relaxed">This link is invalid or the order has been archived.</p>
            </div>
        </div>
    );

    if (paymentStep === 'success') return (
        <div className={`flex items-center justify-center bg-slate-50 p-6 ${isPreview ? 'h-full' : 'min-h-screen'}`}>
            <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-8 text-center animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-2xl font-black text-slate-900 mb-2">Order Confirmed</h2>
                <p className="text-sm text-slate-500 mb-8">Pharmacy has received your payment. We will notify you once it's packed.</p>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-left">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Receipt Info</p>
                    <p className="text-xs font-bold text-slate-800 flex justify-between"><span>Order ID:</span> <span>#{order.id}</span></p>
                    <p className="text-xs font-bold text-slate-800 flex justify-between mt-1"><span>Patient:</span> <span>{order.patient.name}</span></p>
                </div>
            </div>
        </div>
    );

    return (
        <div className={`bg-slate-50 animate-in fade-in duration-500 ${isPreview ? 'h-full' : 'min-h-screen p-4 md:p-8'}`}>
            <div className={`max-w-4xl mx-auto space-y-6 ${isPreview ? 'pb-24' : 'pb-32'}`}>

                {/* Top Branding */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl">M</div>
                        <div>
                            <h1 className="text-lg font-black text-slate-900 leading-none">Prescription Link</h1>
                            <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest mt-1">{hospitalInfo?.name || "MedScript Network"}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ORDER ID</span>
                        <p className="font-bold text-slate-900">#{order.id}</p>
                    </div>
                </div>

                <div className={`grid grid-cols-1 ${isPreview ? 'gap-4' : 'lg:grid-cols-3 gap-6'}`}>
                    {/* Main Content */}
                    <div className={`${isPreview ? '' : 'lg:col-span-2'} space-y-6`}>

                        {/* Patient Card */}
                        <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                                    {order.patient.name.charAt(0)}
                                </div>
                                <div>
                                    <h2 className="font-black text-slate-900">{order.patient.name}</h2>
                                    <p className="text-xs font-bold text-slate-500">{order.patient.age}Y • {order.patient.gender} • {order.patient.bloodGroup}</p>
                                </div>
                            </div>
                        </section>

                        {/* Drugs List */}
                        <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                            <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <div className="w-1.5 h-4 bg-blue-600 rounded-full"></div>
                                Prescribed Medicines
                            </h2>
                            <div className="space-y-4">
                                {order.medicines.map((med, idx) => (
                                    <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                        <div className="flex justify-between items-start mb-2">
                                            <p className="font-bold text-slate-900 text-sm">{med.name}</p>
                                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-[9px] font-black uppercase">{med.duration}</span>
                                        </div>
                                        <p className="text-xs font-bold text-slate-500 flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            {med.dosage}
                                        </p>
                                        {med.instruction && (
                                            <p className="mt-2 text-[10px] italic text-slate-400 border-t border-slate-200/50 pt-2">{med.instruction}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Action/Payment Column */}
                    <div className="space-y-6">
                        <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                            <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Payment</h2>

                            {paymentStep === 'selection' ? (
                                <div className="space-y-4">
                                    <button
                                        onClick={handleOnlinePayment}
                                        disabled={isPreview}
                                        className="w-full p-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-black transition-all flex items-center justify-between group disabled:opacity-80"
                                    >
                                        <span className="flex items-center gap-2">Online Checkout</span>
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </button>

                                    <div className="flex items-center gap-4 py-2">
                                        <div className="flex-1 border-t border-slate-100"></div>
                                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">or</span>
                                        <div className="flex-1 border-t border-slate-100"></div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="w-full p-4 bg-slate-50 text-slate-600 border border-slate-200 rounded-2xl font-bold text-xs flex items-center gap-3">
                                            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                            Pay at Counter
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="py-8 text-center space-y-4">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 mx-auto"></div>
                                    <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">Gateway Loading...</p>
                                </div>
                            )}
                        </section>

                        <section className="bg-slate-900 p-6 rounded-3xl shadow-xl">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Queue Status</p>
                            <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full animate-pulse ${order.status === 'Ready' ? 'bg-emerald-400' : 'bg-amber-400'}`}></div>
                                <p className="text-lg font-black text-white uppercase tracking-tighter">{order.status}</p>
                            </div>
                            <p className="text-[9px] text-slate-500 mt-2 font-bold italic">Wait time approx. 5-10 mins</p>
                        </section>
                    </div>
                </div>
            </div>

            {!isPreview && (
                <div className="fixed bottom-6 left-6 right-6 lg:hidden z-50">
                    <button onClick={handleOnlinePayment} className="w-full p-4 bg-blue-600 text-white rounded-2xl font-black shadow-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                        Complete Order & Pay
                    </button>
                </div>
            )}
        </div>
    );
};

export default OrderViewScreen;
