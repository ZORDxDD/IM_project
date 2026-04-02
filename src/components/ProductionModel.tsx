import { useState } from 'react';
import { ArrowLeft, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ProductionModel() {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    D: '',
    C: '',
    H: '',
    P: '',
    u: '',
  });
  const [results, setResults] = useState<any>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const calculate = () => {
    const { D, C, H, P, u } = inputs;
    const d = parseFloat(D);
    const c = parseFloat(C);
    const h = parseFloat(H);
    const p = parseFloat(P);
    const unitCost = parseFloat(u);

    const ebq = Math.sqrt((2 * d * c * p) / ((p - d) * h));
    const tic = Math.sqrt((2 * d * c * h * (p - d)) / p);
    const totalCost = d * unitCost + tic;
    const tP = ebq / p;
    const optimalProductionTime = ebq / d;
    const optimalCycles = Math.ceil(d / ebq);

    setResults({
      EBQ: ebq.toFixed(2),
      TIC: tic.toFixed(2),
      TotalCost: totalCost.toFixed(2),
      tP: tP.toFixed(4),
      OptimalProductionTime: optimalProductionTime.toFixed(4),
      OptimalCycles: optimalCycles.toString(),
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-white hover:text-green-300 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex p-4 rounded-xl bg-gradient-to-r from-green-500 to-green-600 mb-4">
              <Package className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Production Model / Gradual Supply
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700 animate-slide-left">
              <h2 className="text-2xl font-bold text-white mb-6">Theory</h2>
              <div className="text-slate-300 space-y-4">
                <p className="leading-relaxed">
                  The Production Model (or Gradual Supply model) is used when a firm produces its own inventory at a finite rate. Instead of instant fulfillment, inventory builds up gradually as the production rate exceeds consumption. This model evaluates the Economic Batch Quantity (EBQ).
                </p>
                
                <div className="space-y-2 mt-4">
                  <h3 className="font-semibold text-white">Advantages:</h3>
                  <ul className="list-disc list-inside text-sm pl-2 space-y-1">
                    <li>Noticeably reduces carrying costs compared to models assuming instantaneous supply.</li>
                    <li>Successfully aligns production batch sizes directly with internal consumption demand.</li>
                  </ul>
                  
                  <h3 className="font-semibold text-white mt-3">Disadvantages:</h3>
                  <ul className="list-disc list-inside text-sm pl-2 space-y-1">
                    <li>Heavily assumes fixed machine production rates and a rigorously constant demand.</li>
                    <li>Can be disrupted by machine breakdowns, maintenance, or uneven setup costs.</li>
                  </ul>
                  
                  <h3 className="font-semibold text-white mt-3">Applications:</h3>
                  <p className="text-sm pl-2">Broadly implemented by manufacturing companies determining optimum batch sizes for internal sub-components, continuous flow manufacturing, food processing lines, or pharmaceutical batches.</p>
                </div>

                <div className="bg-slate-900 p-4 rounded-lg mt-4">
                  <h3 className="font-semibold text-green-400 mb-3">Formulas:</h3>
                  <div className="space-y-2 text-sm font-mono">
                    <p>EBQ = √((2×D×C×P)/((P-D)×H))</p>
                    <p>TIC = √((2×D×C×H×(P-D))/P)</p>
                    <p>Total Cost = D×u + TIC</p>
                    <p>tₚ = EBQ/P (Optimal lot size production run)</p>
                    <p>Optimal Production Time = EBQ/D</p>
                    <p>Optimal Number of Cycles = D/EBQ</p>
                  </div>
                </div>
                <div className="text-sm text-slate-400">
                  <p><strong>Where:</strong></p>
                  <p>D = Demand in Units, C = Ordering Cost</p>
                  <p>H = Carrying Cost, P =Production</p>
                  <p>u = Unit Price</p>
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
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-green-500 focus:outline-none transition-colors"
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
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-green-500 focus:outline-none transition-colors"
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
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-green-500 focus:outline-none transition-colors"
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
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-green-500 focus:outline-none transition-colors"
                    placeholder="Enter production"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Unit Price (u)</label>
                  <input
                    type="number"
                    name="u"
                    value={inputs.u}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-green-500 focus:outline-none transition-colors"
                    placeholder="Enter unit price"
                  />
                </div>

                <button
                  onClick={calculate}
                  className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Calculate EBQ
                </button>
              </div>

              {results && (
                <div className="mt-8 p-6 bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-500 rounded-lg animate-fade-in">
                  <h3 className="text-xl font-bold text-white mb-4">Results</h3>
                  <div className="space-y-3 text-slate-200">
                    <div className="flex justify-between">
                      <span className="font-semibold">Economic Batch Quantity (EBQ):</span>
                      <span className="text-green-400 font-bold">{results.EBQ}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Total Inventory Cost:</span>
                      <span className="text-green-400 font-bold">{results.TIC}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Total Cost:</span>
                      <span className="text-green-400 font-bold">{results.TotalCost}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Optimal Lot Size Run (tₚ):</span>
                      <span className="text-green-400 font-bold">{results.tP}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Optimal Production Time:</span>
                      <span className="text-green-400 font-bold">{results.OptimalProductionTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Optimal Number of Cycles:</span>
                      <span className="text-green-400 font-bold">{results.OptimalCycles}</span>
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
