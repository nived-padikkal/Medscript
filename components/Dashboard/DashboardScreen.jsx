
import React, { useState } from 'react';

const DashboardScreen = ({ patients, onNewPrescription }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPatients = patients.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <h2 className="text-3xl font-bold mb-2">Clinical Dashboard</h2>
                    <p className="text-blue-100 font-medium">Synchronized patient database active.</p>
                </div>
                <button onClick={onNewPrescription} className="px-8 py-4 bg-white text-blue-600 rounded-xl font-bold shadow-lg">New Prescription</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Active Patients', value: patients.length, color: 'blue' },
                    { label: 'Today Visits', value: '14', color: 'emerald' },
                    { label: 'Synced Terminals', value: '2', color: 'indigo' },
                    { label: 'Cloud Status', value: 'Live', color: 'amber' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                        <p className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
                    <h3 className="text-xl font-bold text-slate-900">Patient Database</h3>
                    <input type="text" placeholder="Search..." className="w-full md:w-96 pl-4 pr-4 py-3 border border-slate-200 rounded-xl outline-none bg-slate-50 font-medium text-sm" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-100">
                            <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase">Patient</th>
                            <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase">Details</th>
                            <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase">Blood Group</th>
                            <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {filteredPatients.map((p) => (
                            <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-8 py-4 font-bold text-slate-900">{p.name}</td>
                                <td className="px-8 py-4 text-sm text-slate-500">{p.age}Y • {p.gender}</td>
                                <td className="px-8 py-4"><span className="px-2 py-1 bg-red-50 text-red-600 rounded text-xs font-bold">{p.bloodGroup}</span></td>
                                <td className="px-8 py-4 text-right"><button onClick={onNewPrescription} className="text-blue-600 font-bold hover:underline">Prescribe</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DashboardScreen;
