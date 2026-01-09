
import React, { useState } from 'react';

const InventoryScreen = ({ inventory, onRestock }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredItems = inventory.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <h2 className="text-2xl font-black text-slate-900">Live Inventory</h2>
                    <p className="text-slate-500 font-medium">Auto-synced with pharmacy stock</p>
                </div>
                <input
                    type="text"
                    placeholder="Filter drugs..."
                    className="w-full md:w-96 pl-4 pr-4 py-3 border border-slate-200 rounded-xl outline-none bg-slate-50 text-sm font-medium"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 gap-4">
                {filteredItems.map((item) => {
                    const percentage = (item.stock / item.maxStock) * 100;
                    const isLow = item.stock <= item.minThreshold;

                    return (
                        <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center gap-8">
                            <div className="w-full md:w-64">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">{item.id}</span>
                                <h3 className="text-lg font-black text-slate-900 leading-tight">{item.name}</h3>
                                <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-black uppercase mt-2 inline-block">{item.category}</span>
                            </div>

                            <div className="flex-1 w-full">
                                <div className="flex justify-between items-end mb-2 text-sm font-bold">
                                    <span className={isLow ? 'text-red-600' : 'text-slate-600'}>Stock: {item.stock} / {item.maxStock}</span>
                                    <span className={isLow ? 'text-red-600 uppercase tracking-widest' : 'text-emerald-600 uppercase'}>{isLow ? 'REORDER' : 'OK'}</span>
                                </div>
                                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                    <div className={`h-full transition-all duration-1000 ${isLow ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${percentage}%` }}></div>
                                </div>
                                <p className="text-[10px] text-slate-400 font-bold mt-2">RESTOCKED: {item.lastRestocked}</p>
                            </div>

                            <button onClick={() => onRestock(item.id, item.maxStock)} className={`w-full md:w-auto px-6 py-3 rounded-xl font-bold text-sm ${isLow ? 'bg-red-600 text-white' : 'bg-white text-slate-900 border border-slate-200'}`}>Restock</button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default InventoryScreen;
