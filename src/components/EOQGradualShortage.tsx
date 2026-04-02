import { useState } from 'react';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function EOQGradualShortage() {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    D: '',
    C: '',
    H: '',
    P: '',
    S: '',
  });
  const [results, setResults] = useState<any>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const calculate = () => {
    const { D, C, H, P, S } = inputs;
    const d = parseFloat(D);
    const c = parseFloat(C);
    const h = parseFloat(H);
    const p = parseFloat(P);
    const s = parseFloat(S);

    const q = Math.sqrt((2 * d * c * p * (h + s)) / (h * (p - d) * s));
    const q2 = (q * (p - d) * h) / (p * (h + s));
    const tp = q / d;
    const q1 = ((p - d) * q) / p - q2;
    const tic = Math.sqrt((2 * d * c * h * (p - d) * s) / (p * (h + s)));

    setResults({
      OptimalProductionLotSize: q.toFixed(2),
      OptimalShortageLevel: q2.toFixed(2),
      ProductionCycleTime: tp.toFixed(4),
      OptimalInventoryLevel: q1.toFixed(2),
      TotalMinimumVariableCost: tic.toFixed(2),
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-white hover:text-red-300 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex p-4 rounded-xl bg-gradient-to-r from-red-500 to-red-600 mb-4">
              <TrendingUp className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              EOQ with Gradual Supply & Shortage
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700 animate-slide-left">
              <h2 className="text-2xl font-bold text-white mb-6">Theory</h2>
              <div className="text-slate-300 space-y-4">
                <p className="leading-relaxed">
                  This model combines gradual production/supply with the possibility of planned shortages. It is used when inventory is replenished over time and allowing backorders can paradoxically reduce total costs. This is considered the most comprehensive deterministic inventory model.
                </p>
                
                <div className="space-y-2 mt-4">
                  <h3 className="font-semibold text-white">Advantages:</h3>
                  <ul className="list-disc list-inside text-sm pl-2 space-y-1">
                    <li>Offers the lowest possible theoretical cost by balancing setup, holding, and backorder costs over a slow production cycle.</li>
                    <li>Highly realistic for manufacturing scenarios where production takes considerable time.</li>
                  </ul>
                  
                  <h3 className="font-semibold text-white mt-3">Disadvantages:</h3>
                  <ul className="list-disc list-inside text-sm pl-2 space-y-1">
                    <li>Complex to calculate, implement, and track continuously.</li>
                    <li>Requires highly predictable production rates and compliant customers willing to accept delays.</li>
                  </ul>
                  
                  <h3 className="font-semibold text-white mt-3">Applications:</h3>
                  <p className="text-sm pl-2">Primarily used in heavy industry, specialized equipment manufacturing, and aerospace parts where production takes significant time, and customer backlogging is standard industry practice.</p>
                </div>

                <div className="bg-slate-900 p-4 rounded-lg mt-4">
                  <h3 className="font-semibold text-red-400 mb-3">Formulas:</h3>
                  <div className="space-y-2 text-sm font-mono">
                    <p>Q (Optimal Production Lot Size):</p>
                    <p>Q = √((2×D×C×P×(H+S))/(H×(P-D)×S))</p>
                    <p className="mt-2">Q₂ (Optimal Shortage Level):</p>
                    <p>Q₂ = (Q×(P-D)×H)/(P×(H+S))</p>
                    <p className="mt-2">tₚ (Production Cycle Time) = Q/D</p>
                    <p>Q₁ (Optimal Inventory Level):</p>
                    <p>Q₁ = ((P-D)×Q/P) - Q₂</p>
                    <p className="mt-2">TIC (Total Minimum Variable Cost):</p>
                    <p>TIC = √((2×D×C×H×(P-D)×S)/(P×(H+S)))</p>
                  </div>
                </div>
                <div className="text-sm text-slate-400">
                  <p><strong>Where:</strong></p>
                  <p>D = Demand in Units, C = Ordering Cost</p>
                  <p>H = Carrying Cost, P = Production</p>
                  <p>S = Shortage Cost</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700 animate-slide-right">
              <h2 className="text-2xl font-bold text-white mb-6">Calculator</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Demand in Units (D)</label>
                  <input
                    type="number"
                    name="D"
                    value={inputs.D}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-red-500 focus:outline-none transition-colors"
                    placeholder="Enter demand"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Ordering Cost (C)</label>
                  <input
                    type="number"
                    name="C"
                    value={inputs.C}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-red-500 focus:outline-none transition-colors"
                    placeholder="Enter ordering cost"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Carrying Cost (H)</label>
                  <input
                    type="number"
                    name="H"
                    value={inputs.H}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-red-500 focus:outline-none transition-colors"
                    placeholder="Enter carrying cost"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Production (P)</label>
                  <input
                    type="number"
                    name="P"
                    value={inputs.P}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-red-500 focus:outline-none transition-colors"
                    placeholder="Enter production "
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Shortage Cost (S)</label>
                  <input
                    type="number"
                    name="S"
                    value={inputs.S}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-red-500 focus:outline-none transition-colors"
                    placeholder="Enter shortage cost"
                  />
                </div>

                <button
                  onClick={calculate}
                  className="w-full py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Calculate Optimal Parameters
                </button>
              </div>

              {results && (
                <div className="mt-8 p-6 bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500 rounded-lg animate-fade-in">
                  <h3 className="text-xl font-bold text-white mb-4">Results</h3>
                  <div className="space-y-3 text-slate-200">
                    <div className="flex justify-between">
                      <span className="font-semibold">Optimal Production Lot Size (Q):</span>
                      <span className="text-red-400 font-bold">{results.OptimalProductionLotSize}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Optimal Shortage Level (Q₂):</span>
                      <span className="text-red-400 font-bold">{results.OptimalShortageLevel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Production Cycle Time (tₚ):</span>
                      <span className="text-red-400 font-bold">{results.ProductionCycleTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Optimal Inventory Level (Q₁):</span>
                      <span className="text-red-400 font-bold">{results.OptimalInventoryLevel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Total Minimum Variable Cost:</span>
                      <span className="text-red-400 font-bold">{results.TotalMinimumVariableCost}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
