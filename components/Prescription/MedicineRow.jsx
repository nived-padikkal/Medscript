
import React, { useState } from 'react';
import { DOSAGE_OPTIONS, DURATION_OPTIONS } from '../../constants';

const MedicineRow = ({ medicine, onChange, onRemove, availableMedicines }) => {
    const [showDropdown, setShowDropdown] = useState(false);

    const filteredMeds = availableMedicines.filter(m =>
        m.toLowerCase().includes(medicine.name.toLowerCase())
    ).slice(0, 10);

    const handleSelect = (name) => {
        onChange({ ...medicine, name });
        setShowDropdown(false);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start bg-slate-50 p-4 rounded-xl relative border border-slate-100">
            <div className="md:col-span-4 relative">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                    Medicine
                </label>
                <input
                    type="text"
                    placeholder="Search inventory..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 outline-none text-sm transition-all focus:ring-2 focus:ring-blue-500"
                    value={medicine.name}
                    onChange={(e) => {
                        onChange({ ...medicine, name: e.target.value });
                        setShowDropdown(true);
                    }}
                    onFocus={() => setShowDropdown(true)}
                    onBlur={() => {
                        setTimeout(() => setShowDropdown(false), 200);
                    }}
                />
                {showDropdown && medicine.name.length > 0 && filteredMeds.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-xl max-h-48 overflow-y-auto">
                        {filteredMeds.map((m, idx) => (
                            <button
                                key={idx}
                                className="w-full text-left px-3 py-2 text-sm font-medium hover:bg-blue-50 flex items-center justify-between group"
                                onClick={() => handleSelect(m)}
                            >
                                <span>{m}</span>
                                <span className="text-[10px] text-slate-300 group-hover:text-blue-400">Select</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Dosage</label>
                <select className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:ring-2 focus:ring-blue-500" value={medicine.dosage} onChange={(e) => onChange({ ...medicine, dosage: e.target.value })}>
                    <option value="">Select</option>
                    {DOSAGE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </div>
            <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Duration</label>
                <select className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:ring-2 focus:ring-blue-500" value={medicine.duration} onChange={(e) => onChange({ ...medicine, duration: e.target.value })}>
                    <option value="">Days</option>
                    {DURATION_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </div>
            <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Instructions</label>
                <input type="text" placeholder="Notes..." className="w-full px-3 py-2 rounded-lg border border-slate-200 outline-none text-sm focus:ring-2 focus:ring-blue-500" value={medicine.instruction} onChange={(e) => onChange({ ...medicine, instruction: e.target.value })} />
            </div>
            <div className="md:col-span-1 pt-6 flex justify-end">
                <button onClick={onRemove} className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
            </div>
        </div>
    );
};

export default MedicineRow;
