
import React from 'react';

const PatientsScreen = ({ patients, onSelectPatient }) => {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="p-6 bg-slate-50 border-b border-slate-200">
                <h2 className="text-xl font-black text-slate-900">Master Patient Index</h2>
                <p className="text-sm text-slate-500">Total Records: {patients.length}</p>
            </div>
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase">
                        <th className="p-6">ID</th>
                        <th className="p-6">Name</th>
                        <th className="p-6">Contact</th>
                        <th className="p-6">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {patients.map(p => (
                        <tr key={p.id} className="hover:bg-slate-50/50">
                            <td className="p-6 text-sm font-bold text-slate-400">#{p.id}</td>
                            <td className="p-6 font-bold text-slate-900">{p.name}</td>
                            <td className="p-6 text-sm text-slate-500">{p.phone}</td>
                            <td className="p-6"><button onClick={onSelectPatient} className="text-blue-600 font-bold hover:underline">History</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PatientsScreen;
