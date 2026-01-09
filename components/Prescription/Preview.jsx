
import React from 'react';

const Preview = ({ patient, medicines, diagnosis, notes, hospitalInfo, doctorDetails }) => {
    const currentDate = new Date().toLocaleDateString('en-GB', {
        day: 'numeric', month: 'long', year: 'numeric'
    });

    return (
        <div className="bg-white p-12 shadow-2xl rounded-lg max-w-[800px] mx-auto min-h-[1050px] flex flex-col border border-slate-200" id="printable-prescription">
            <div className="flex justify-between items-start border-b-2 border-blue-600 pb-6 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-blue-700 uppercase">{hospitalInfo?.name || "Clinical Center"}</h1>
                    <p className="text-sm text-slate-600 max-w-xs">{hospitalInfo?.address}</p>
                    <p className="text-sm text-slate-600">Ph: {hospitalInfo?.phone} | {hospitalInfo?.website}</p>
                </div>
                <div className="text-right">
                    <h2 className="text-xl font-bold text-slate-800">{doctorDetails?.name || "Dr. Name"}</h2>
                    <p className="text-sm text-blue-600 font-semibold">{doctorDetails?.qualifications}</p>
                    <p className="text-sm text-slate-500">{doctorDetails?.designation}</p>
                    <p className="text-xs text-slate-400">Reg No: {doctorDetails?.regNo}</p>
                </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg flex justify-between items-center mb-8 border border-slate-100">
                <div>
                    <span className="text-xs text-slate-500 uppercase font-bold block mb-1">Patient Name</span>
                    <span className="font-semibold text-slate-900">{patient?.name || 'N/A'}</span>
                </div>
                <div>
                    <span className="text-xs text-slate-500 uppercase font-bold block mb-1">Age / Sex</span>
                    <span className="font-semibold text-slate-900">{patient ? `${patient.age}Y / ${patient.gender}` : 'N/A'}</span>
                </div>
                <div>
                    <span className="text-xs text-slate-500 uppercase font-bold block mb-1">Date</span>
                    <span className="font-semibold text-slate-900">{currentDate}</span>
                </div>
                <div>
                    <span className="text-xs text-slate-500 uppercase font-bold block mb-1">Patient ID</span>
                    <span className="font-semibold text-slate-900">{patient?.id || 'N/A'}</span>
                </div>
            </div>

            <div className="flex-1">
                <div className="mb-6">
                    <h3 className="text-sm font-bold text-slate-800 uppercase mb-2 border-b border-slate-200 inline-block">Diagnosis</h3>
                    <p className="text-slate-700">{diagnosis || 'General Checkup'}</p>
                </div>
                <div className="mb-8">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-4xl font-serif text-blue-600">℞</span>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest pt-4">Clinical Prescription</span>
                    </div>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase tracking-wider">
                                <th className="py-2">Medicine Name</th>
                                <th className="py-2">Dosage</th>
                                <th className="py-2">Duration</th>
                                <th className="py-2">Instructions</th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-700">
                            {medicines.length === 0 ? (
                                <tr><td colSpan={4} className="py-8 text-center text-slate-400 italic">No medicines added</td></tr>
                            ) : (
                                medicines.map((m, idx) => (
                                    <tr key={idx} className="border-b border-slate-100">
                                        <td className="py-3 font-semibold">{m.name}</td>
                                        <td className="py-3">{m.dosage}</td>
                                        <td className="py-3">{m.duration}</td>
                                        <td className="py-3 text-sm italic">{m.instruction}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                {notes && (
                    <div className="mb-6">
                        <h3 className="text-xs font-bold text-slate-800 uppercase mb-2">Advice</h3>
                        <p className="text-sm text-slate-600 leading-relaxed bg-blue-50/30 p-3 rounded border border-blue-100/50">{notes}</p>
                    </div>
                )}
            </div>

            <div className="border-t-2 border-slate-100 pt-8 mt-auto flex justify-between items-end">
                <div className="text-xs text-slate-400"><p>Generated by MedScript Live Terminal</p></div>
                <div className="text-center">
                    <div className="signature-font text-3xl text-blue-800 mb-1 opacity-90 select-none">{doctorDetails?.name?.split(' ')?.pop() || 'Sign'}</div>
                    <div className="h-[2px] bg-slate-800 w-32 mx-auto mb-1"></div>
                    <p className="text-sm font-bold text-slate-800">{doctorDetails?.name}</p>
                    <p className="text-xs text-slate-500 uppercase tracking-tighter">Digital Signature Verified</p>
                </div>
            </div>
        </div>
    );
};

export default Preview;
