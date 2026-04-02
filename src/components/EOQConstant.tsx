import { useState } from 'react';
import { ArrowLeft, Calculator } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function EOQConstant() {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    D: '',
    C: '',
    H: '',
    u: '',
    I: '',
    LT: '',
    demandType: 'units',
    carryingCostType: 'direct', // 'direct' for H or 'percentage' for I
  });
  const [results, setResults] = useState<any>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const calculate = () => {
    const { D, C, H, u, I, LT, demandType, carryingCostType } = inputs;
    const d = Number(D);
    const c = Number(C);
    let h = Number(H);
    const unitCost = Number(u);
    const i = Number(I);
    const lt = Number(LT);

    if (carryingCostType === 'percentage') {
      h = (i / 100) * unitCost;
    }

    if (demandType === 'units') {
      const eoq = Math.sqrt((2 * d * c) / h);
      const tic = (d * c) / eoq + (eoq * h) / 2;
      const totalCost = d * unitCost + tic;
      const reorderLevel = d * lt;

      setResults({
        EOQ: eoq.toFixed(2),
        TIC: tic.toFixed(2),
        TotalCost: totalCost.toFixed(2),
        ReorderLevel: reorderLevel.toFixed(2),
        type: 'units',
      });
    } else {
      const eoq = Math.sqrt((2 * d * c) / h);
      const tic = (d * c) / eoq + (eoq * h) / 2;
      const totalCost = d * unitCost + tic;
      const reorderLevel = d * lt;

      setResults({
        EOQ: eoq.toFixed(2),
        TIC: tic.toFixed(2),
        TotalCost: totalCost.toFixed(2),
        ReorderLevel: reorderLevel.toFixed(2),
        type: 'rupee',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-white hover:text-blue-300 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex p-4 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 mb-4">
              <Calculator className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              EOQ Model with Constant Demand
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700 animate-slide-left">
              <h2 className="text-2xl font-bold text-white mb-6">Theory</h2>
              <div className="text-slate-300 space-y-4">
                <p className="leading-relaxed">
                  The Economic Order Quantity (EOQ) model determines the optimal order quantity that minimizes total inventory costs. It strikes a balance between <strong className="text-blue-300">inventory holding costs</strong> (which increase with larger orders) and <strong className="text-blue-300">ordering costs</strong> (which decrease as you order fewer times a year).
                </p>
                
                <div className="space-y-2 mt-4">
                  <h3 className="font-semibold text-white">Advantages:</h3>
                  <ul className="list-disc list-inside text-sm pl-2 space-y-1">
                    <li>Simple to understand, calculate, and implement.</li>
                    <li>Effectively minimizes total costs (ordering + carrying).</li>
                    <li>Helps avoid costly over-stocking and under-stocking scenarios.</li>
                  </ul>
                  
                  <h3 className="font-semibold text-white mt-3">Disadvantages:</h3>
                  <ul className="list-disc list-inside text-sm pl-2 space-y-1">
                    <li>Relies on highly unrealistic assumptions like constant demand and no lead time variance.</li>
                    <li>Does not account for bulk/quantity discounts or seasonal fluctuations.</li>
                  </ul>
                  
                  <h3 className="font-semibold text-white mt-3">Applications:</h3>
                  <p className="text-sm pl-2">Ideally suited for managing finished goods with stable, predictable consumption rates, basic raw materials, and repetitive office supplies where demand does not fluctuate wildly.</p>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 mt-4">
                  <h3 className="font-semibold text-blue-400 mb-2">Key Assumptions:</h3>
                  <ul className="list-disc list-inside text-sm space-y-1 text-slate-300 ml-1">
                    <li>Demand rate is known and uniformly constant.</li>
                    <li>Lead time is deterministic and consistent.</li>
                    <li>Replenishment is instantaneous (entire batch arrives at once).</li>
                    <li>No shortages or stockouts are allowed.</li>
                    <li>Unit cost, ordering cost, and carrying cost are fixed.</li>
                  </ul>
                </div>

                <div className="bg-slate-900 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-400 mb-3">Formulas:</h3>
                  <div className="space-y-2 text-sm font-mono">
                    <p><span className="text-green-400">If demand in units:</span></p>
                    <p>EOQ = √((2×D×C)/H)</p>
                    <p>TIC = (D×C)/EOQ + (EOQ×H)/2</p>
                    <p>Total Cost = D×u + TIC</p>
                    <p className="mt-3"><span className="text-green-400">If demand in rupees:</span></p>
                    <p>EOQ = √((2×D×C)/((I/100)×u))</p>
                    <p>Reorder Level = D × Lead Time</p>
                  </div>
                </div>
                <div className="text-sm text-slate-400">
                  <p><strong>Where:</strong></p>
                  <p>D = Demand, C = Ordering Cost, H = Carrying Cost</p>
                  <p>u = Unit Cost, I = Carrying Cost %, LT = Lead Time</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700 animate-slide-right">
              <h2 className="text-2xl font-bold text-white mb-6">Calculator</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Demand Type</label>
                  <select
                    name="demandType"
                    value={inputs.demandType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-blue-500 focus:outline-none transition-colors"
                  >
                    <option value="units">Units</option>
                    <option value="rupee">Rupee</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Demand (D)</label>
                  <input
                    type="number"
                    name="D"
                    value={inputs.D}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-blue-500 focus:outline-none transition-colors"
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
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="Enter ordering cost"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Unit Cost (u)</label>
                  <input
                    type="number"
                    name="u"
                    value={inputs.u}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="Enter unit cost"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Carrying Cost Input Type</label>
                  <div className="flex gap-4">
                    <label className="flex items-center cursor-pointer text-slate-300 hover:text-white transition-colors">
                      <input
                        type="radio"
                        name="carryingCostType"
                        value="direct"
                        checked={inputs.carryingCostType === 'direct'}
                        onChange={handleInputChange}
                        className="w-4 h-4 mr-2 cursor-pointer"
                      />
                      Direct Cost (H)
                    </label>
                    <label className="flex items-center cursor-pointer text-slate-300 hover:text-white transition-colors">
                      <input
                        type="radio"
                        name="carryingCostType"
                        value="percentage"
                        checked={inputs.carryingCostType === 'percentage'}
                        onChange={handleInputChange}
                        className="w-4 h-4 mr-2 cursor-pointer"
                      />
                      Percentage (I)
                    </label>
                  </div>
                </div>

                {inputs.carryingCostType === 'direct' && (
                  <div>
                    <label className="block text-slate-300 mb-2 font-semibold">Carrying Cost (H)</label>
                    <input
                      type="number"
                      name="H"
                      value={inputs.H}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="Enter carrying cost"
                    />
                    <p className="text-xs text-slate-400 mt-1">Enter the direct carrying cost per unit per year</p>
                  </div>
                )}

                {inputs.carryingCostType === 'percentage' && (
                  <div>
                    <label className="block text-slate-300 mb-2 font-semibold">Carrying Cost Percentage (I)</label>
                    <input
                      type="number"
                      name="I"
                      value={inputs.I}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="Enter carrying cost percentage"
                    />
                    <p className="text-xs text-slate-400 mt-1">H will be calculated as: H = (I/100) × Unit Cost</p>
                  </div>
                )}

                <div>
                  <label className="block text-slate-300 mb-2 font-semibold">Lead Time (LT) in Years</label>
                  <input
                    type="number"
                    name="LT"
                    value={inputs.LT}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="Enter lead time"
                  />
                </div>

                <button
                  onClick={calculate}
                  className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Calculate EOQ
                </button>
              </div>

              {results && (
                <div className="mt-8 p-6 bg-gradient-to-r from-blue-500/10 to-blue-600/10 border border-blue-500 rounded-lg animate-fade-in">
                  <h3 className="text-xl font-bold text-white mb-4">Results</h3>
                  <div className="space-y-3 text-slate-200">
                    <div className="flex justify-between">
                      <span className="font-semibold">EOQ ({results.type}):</span>
                      <span className="text-blue-400 font-bold">{results.EOQ}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Total Inventory Cost:</span>
                      <span className="text-blue-400 font-bold">{results.TIC}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Total Cost:</span>
                      <span className="text-blue-400 font-bold">{results.TotalCost}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Reorder Level:</span>
                      <span className="text-blue-400 font-bold">{results.ReorderLevel}</span>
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
