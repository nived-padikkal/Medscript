
import React, { useState } from 'react';
import { supabase } from '../../services/supabaseClient';

const LoginPage = ({ onLogin }) => {
    const [username, setUsername] = useState('dr_arvind');
    const [password, setPassword] = useState('password123');
    const [role, setRole] = useState('Doctor');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const { data, error: authError } = await supabase
            .from('users')
            .select('*')
            .eq('username', username)
            .eq('password', password)
            .eq('role', role)
            .single();

        if (authError || !data) {
            setError("Invalid credentials or role selection.");
            setIsLoading(false);
        } else {
            setTimeout(() => {
                onLogin(data.role, data.name, data.id);
                setIsLoading(false);
            }, 500);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden">
            <div className="absolute top-0 -left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10 relative z-10 border border-slate-100">
                <div className="text-center mb-10">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl shadow-xl mb-6 transform -rotate-6 transition-colors duration-500 ${role === 'Doctor' ? 'bg-blue-600' : 'bg-emerald-600'}`}>
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-900">MedScript Live</h1>
                    <p className="text-slate-500 mt-2 font-medium italic">Synchronized Clinical Portal</p>
                </div>

                <div className="flex bg-slate-100 p-1 rounded-xl mb-8">
                    <button onClick={() => setRole('Doctor')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${role === 'Doctor' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>Doctor</button>
                    <button onClick={() => setRole('Pharmacy')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${role === 'Pharmacy' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500'}`}>Pharmacy</button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-lg border border-red-100">{error}</div>}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Username</label>
                        <input type="text" required className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-slate-50 font-medium" value={username} onChange={(e) => setUsername(e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                        <input type="password" required className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-slate-50 font-medium" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button type="submit" disabled={isLoading} className={`w-full text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 ${role === 'Doctor' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}>
                        {isLoading ? "Syncing..." : `Enter ${role} Network`}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
