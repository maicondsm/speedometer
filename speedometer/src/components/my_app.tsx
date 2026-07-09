import { useState } from 'react';
import '../App.css';
import Vel from './inputNumber';

export default function MyApp() {
    const [vel, setVel] = useState(0);
    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-black p-6">
            <div className="w-full max-w-md rounded-3xl bg-gray-800/80 border border-gray-700 shadow-2xl backdrop-blur-md p-8">
                <h1 className="text-3xl font-bold text-center text-white mb-2">Controle de Velocidade</h1>
                <p className="text-center text-gray-400 mb-8">Informe a velocidade atual do veículo.</p>
                <Vel
                    label="Velocidade (km/h)"
                    inputId="vel"
                    inputOnChange={setVel}
                    min={0}
                />
                <div className="mt-8 text-center">
                    <p className="text-gray-300 text-lg">Velocidade atual</p>
                    <p className="text-6xl font-extrabold text-cyan-400 mt-2">{vel}</p>
                    <p className="text-gray-400 uppercase tracking-widest">km/h</p>
                </div>
                <div className="mt-8">
                    {vel >= 46 ? (
                        <div className="rounded-xl bg-red-500/15 border border-red-500 p-4 text-center">
                            <p className="text-red-500 text-lg font-bold">🚨 Multado!</p>
                            <p className="text-white">Você está acima do limite de velocidade.</p>
                        </div>
                    ): vel >= 42 && vel <= 45 ?(
                        <div className="rounded-xl bg-yellow-500/15 border border-yellow-500 p-4 text-center">
                            <p className="text-yellow-400 text-lg font-bold">⚠️ Atenção!</p>
                            <p className="text-yellow-200">
                                Você está exatamente no limite de velocidade.
                            </p>
                        </div>
                    ):(
                        <div className="rounded-xl bg-green-500/15 border border-green-500 p-4 text-center">
                            <p className="text-green-400 text-lg font-bold">✅ Boa viagem!</p>
                            <p className="text-green-200">Continue dirigindo com segurança.</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}