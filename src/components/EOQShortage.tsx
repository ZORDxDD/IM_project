import { useState } from 'react';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function EOQShortage() {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    D: '',
    C: '',
    H: '',
    S: '',
    u: '',
  });
  const [results, setResults] = useState<any>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const calculate = () => {
    const { D, C, H, S, u } = inputs;
    const d = parseFloat(D);
    const c = parseFloat(C);
    const h = parseFloat(H);
    const s = parseFloat(S);
    const unitCost = parseFloat(u);

    const eoq = Math.sqrt((2 * d * c * (h + s)) / (s * h));
    const m = Math.sqrt((2 * d * c * s) / ((h + s) * h));
    const r = eoq - m;
    const t = eoq / d;
    const tic = Math.sqrt((2 * d * c * h * s) / (s + h));
    const totalCost = d * unitCost + tic;

    setResults({
      EOQ: eoq.toFixed(2),
      OptimalStockLevel: m.toFixed(2),
      OptimalShortageLevel: r.toFixed(2),
      TotalCycleTime: t.toFixed(4),
      TIC: tic.toFixed(2),
      TotalCost: totalCost.toFixed(2),
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-white hover:text-orange-300 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex p-4 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 mb-4">
              <AlertTriangle className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              EOQ Model with Shortage
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700 animate-slide-left">
              <h2 className="text-2xl font-bold text-white mb-6">Theory</h2>
              <div className="text-slate-300 space-y-4">
                <p className="leading-relaxed">
                  The EOQ model with shortage expands on traditional EOQ by allowing planned stockouts or backorders. This model is appropriate when the penalty of shortage costs is relatively lower than the cost of carrying excess inventory, making it economical to delay customer fulfillment.
                </p>
                
                <div className="space-y-2 mt-4">
                  <h3 className="font-semibold text-white">Advantages:</h3>
                  <ul className="list-disc list-inside text-sm pl-2 space-y-1">
                    <li>Reduces overall total costs significantly if storage is extremely expensive.</li>
                    <li>Lowers average inventory levels, freeing up capital space.</li>
                  </ul>
                  
                  <h3 className="font-semibold text-white mt-3">Disadvantages:</h3>
                  <ul className="list-disc list-inside text-sm pl-2 space-y-1">
                    <li>High risk of customer dissatisfaction due to wait times.</li>
                    <li>Complex to accurately estimate actual shortage costs (such as long-term loss of goodwill).</li>
                  </ul>
                  
                  <h3 className="font-semibold text-white mt-3">Applications:</h3>
                  <p className="text-sm pl-2">Ideal for high-end manufacturing, custom orders, high-value electronics, or items where customers are inherently willing to wait, such as premium luxury vehicles or bespoke furniture.</p>
                </div>

                <div className="bg-slate-900 p-4 rounded-lg mt-4">
                  <h3 className="font-semibold text-orange-400 mb-3">Formulas:</h3>
                  <div className="space-y-2 text-sm font-mono">
                    <p>EOQ = √((2×D×C×(H+S))/(S×H))</p>
                    <p>M (Optimal Stock Level) = √((2×D×C×S)/((H+S)×H))</p>
                    <p>R (Optimal Shortage Level) = EOQ - M</p>
                    <p>t (Total Cycle Time) = EOQ/D</p>
                    <p>TIC = √((2×D×C×H×S)/(S+H))</p>
                    <p>Total Cost = D×u + TIC</p>
                  </div>
                </div>
                <div className="text-sm text-slate-400">
                  <p><strong>Where:</strong></p>
                  <p>D = Demand in Units, C = Ordering Cost</p>
                  <p>H = Carrying Cost, S = Shortage Cost</p>
                  <p>u = Unit Cost</p>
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
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-orange-500 focus:outline-none transition-colors"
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
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-orange-500 focus:outline-none transition-colors"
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
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="Enter carrying cost"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Shortage Cost (S)</label>
                  <input
                    type="number"
                    name="S"
                    value={inputs.S}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="Enter shortage cost"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Unit Cost (u)</label>
                  <input
                    type="number"
                    name="u"
                    value={inputs.u}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="Enter unit cost"
                  />
                </div>

                <button
                  onClick={calculate}
                  className="w-full py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Calculate EOQ with Shortage
                </button>
              </div>

              {results && (
                <div className="mt-8 p-6 bg-gradient-to-r from-orange-500/10 to-orange-600/10 border border-orange-500 rounded-lg animate-fade-in">
                  <h3 className="text-xl font-bold text-white mb-4">Results</h3>
                  <div className="space-y-3 text-slate-200">
                    <div className="flex justify-between">
                      <span className="font-semibold">EOQ:</span>
                      <span className="text-orange-400 font-bold">{results.EOQ}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Optimal Stock Level (M):</span>
                      <span className="text-orange-400 font-bold">{results.OptimalStockLevel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Optimal Shortage Level (R):</span>
                      <span className="text-orange-400 font-bold">{results.OptimalShortageLevel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Total Cycle Time (t):</span>
                      <span className="text-orange-400 font-bold">{results.TotalCycleTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Total Inventory Cost:</span>
                      <span className="text-orange-400 font-bold">{results.TIC}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Total Cost:</span>
                      <span className="text-orange-400 font-bold">{results.TotalCost}</span>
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
