
import React, { useState } from 'react';
import MedicineRow from './MedicineRow';
import Preview from './Preview';

const PrescriptionPanel = ({ patients, onSendToPharmacy, hospitalInfo, doctorDetails, availableMedicines, allOrders }) => {
    const [currentPatientIndex, setCurrentPatientIndex] = useState(0);
    const [medicines, setMedicines] = useState([
        { name: '', dosage: '', duration: '', instruction: '' }
    ]);
    const [diagnosis, setDiagnosis] = useState('');
    const [notes, setNotes] = useState('');

    const selectedPatient = patients[currentPatientIndex] || null;

    // Filter orders for the selected patient to show history
    const patientHistory = allOrders.filter(o => o.patient.id === selectedPatient?.id);

    const addMedicine = () => {
        setMedicines([...medicines, { name: '', dosage: '', duration: '', instruction: '' }]);
    };

    const updateMedicine = (index, updated) => {
        const newMeds = [...medicines];
        newMeds[index] = updated;
        setMedicines(newMeds);
    };

    const removeMedicine = (index) => {
        setMedicines(medicines.filter((_, i) => i !== index));
    };

    const handleNextPatient = () => {
        setMedicines([{ name: '', dosage: '', duration: '', instruction: '' }]);
        setDiagnosis('');
        setNotes('');
        setCurrentPatientIndex((prev) => (prev + 1) % (patients.length || 1));
    };

    const handleFinalize = () => {
        const validMeds = medicines.filter(m => m.name);
        if (selectedPatient && validMeds.length > 0) {
            onSendToPharmacy(selectedPatient, validMeds);
            window.print();
        } else {
            alert("Validation Error: Select patient and at least one medication.");
        }
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8 pb-20 animate-in">
            <div className="flex-1 space-y-8 no-print">
                {/* Active Consultation Section */}
                <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            Active Consultation
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                        <div className="bg-slate-50 p-6 rounded-2xl border border-blue-100 flex justify-between items-center">
                            <div>
                                <p className="text-xs font-bold text-blue-600 uppercase mb-1">Patient Info</p>
                                <h3 className="text-lg font-bold text-slate-900">{selectedPatient?.name || "No Patient Selected"}</h3>
                                <p className="text-sm text-slate-500 font-medium">{selectedPatient?.age}Y • {selectedPatient?.gender}</p>
                            </div>
                            <button onClick={handleNextPatient} className="p-3 bg-white hover:bg-blue-600 hover:text-white text-blue-600 rounded-xl shadow-sm border border-slate-200 font-bold text-sm">Next Patient</button>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Diagnosis</label>
                            <input type="text" placeholder="Diagnosis..." className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium outline-none" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} />
                        </div>
                    </div>
                </section>

                {/* Previous History / Fatture Section */}
                <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                    <div className="flex items-center gap-2 mb-6">
                        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h2 className="text-xl font-bold text-slate-900">Patient History</h2>
                    </div>
                    {patientHistory.length === 0 ? (
                        <div className="py-8 text-center border-2 border-dashed border-slate-100 rounded-2xl">
                            <p className="text-slate-400 italic text-sm">No previous prescription history found.</p>
                        </div>
                    ) : (
                        <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                            {patientHistory.map((h) => (
                                <div key={h.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{h.id}</span>
                                            <span className="text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded border">{h.timestamp}</span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-800">{h.medicines.map(m => m.name).join(", ")}</p>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter ${h.status === 'Ready' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                                        {h.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Medication Entry Section */}
                <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                            <span>New Medication</span>
                        </h2>
                        <button onClick={addMedicine} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold shadow-lg shadow-blue-200">Add Drug</button>
                    </div>
                    <div className="space-y-4">
                        {medicines.map((m, idx) => (
                            <MedicineRow
                                key={idx}
                                medicine={m}
                                onChange={(updated) => updateMedicine(idx, updated)}
                                onRemove={() => removeMedicine(idx)}
                                availableMedicines={availableMedicines}
                                patientAge={selectedPatient?.age || 0}
                            />
                        ))}
                    </div>
                    <div className="mt-8">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Advice & Clinical Notes</label>
                        <textarea rows={3} placeholder="Advice & Followup..." className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 outline-none" value={notes} onChange={(e) => setNotes(e.target.value)} />
                    </div>
                    <button onClick={handleFinalize} className="mt-8 w-full px-6 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        Finalize & Print Prescription
                    </button>
                </section>
            </div>

            <div className="lg:w-[500px] flex-shrink-0">
                <div className="sticky top-8 no-print transform origin-top lg:scale-[0.55] xl:scale-[0.75]">
                    <Preview patient={selectedPatient} medicines={medicines.filter(m => m.name)} diagnosis={diagnosis} notes={notes} hospitalInfo={hospitalInfo} doctorDetails={doctorDetails} />
                </div>
                <div className="hidden print:block fixed inset-0 z-[9999] bg-white">
                    <Preview patient={selectedPatient} medicines={medicines.filter(m => m.name)} diagnosis={diagnosis} notes={notes} hospitalInfo={hospitalInfo} doctorDetails={doctorDetails} />
                </div>
            </div>
        </div>
    );
};

export default PrescriptionPanel;
