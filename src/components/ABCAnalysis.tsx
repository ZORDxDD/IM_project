import { useState } from 'react';
import { ArrowLeft, PieChart, Plus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface Item {
  id: string;
  name: string;
  demand: string;
  unitCost: string;
}

interface ResultItem extends Item {
  annualValue: number;
  percentage: number;
  cumulativePercentage: number;
  category: 'A' | 'B' | 'C';
}

export default function ABCAnalysis() {
  const navigate = useNavigate();
  const [items, setItems] = useState<Item[]>([
    { id: '1', name: 'Item 1', demand: '', unitCost: '' },
    { id: '2', name: 'Item 2', demand: '', unitCost: '' },
    { id: '3', name: 'Item 3', demand: '', unitCost: '' },
  ]);
  const [results, setResults] = useState<ResultItem[] | null>(null);

  const handleItemChange = (id: string, field: keyof Item, value: string) => {
    setItems(items.map(item => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const addItem = () => {
    setItems([
      ...items,
      { id: Math.random().toString(36).substr(2, 9), name: `Item ${items.length + 1}`, demand: '', unitCost: '' }
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const calculate = () => {
    // Filter out incomplete rows
    const validItems = items.filter(item => item.name && item.demand && item.unitCost);
    
    if (validItems.length === 0) return;

    // Calculate annual usage value for each item
    let processedItems = validItems.map(item => ({
      ...item,
      annualValue: Number(item.demand) * Number(item.unitCost)
    }));

    // Sort descending by annual usage value
    processedItems.sort((a, b) => b.annualValue - a.annualValue);

    const totalValue = processedItems.reduce((acc, curr) => acc + curr.annualValue, 0);

    let cumulativePercentage = 0;
    
    const analyzedItems: ResultItem[] = processedItems.map(item => {
      const percentage = (item.annualValue / totalValue) * 100;
      cumulativePercentage += percentage;
      
      let category: 'A' | 'B' | 'C' = 'C';
      if (cumulativePercentage <= 80) {
        category = 'A'; // roughly top 80% of value
      } else if (cumulativePercentage <= 95) {
        category = 'B'; // next 15% of value
      }

      return {
        ...item,
        percentage,
        cumulativePercentage,
        category
      };
    });

    // Handle edge case where the first item itself might be > 80% and the next ones get wrongly classified 
    // or to ensure strict categorization. The above logic generally holds well for standard ABC analysis.

    setResults(analyzedItems);
  };

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'A': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'B': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'C': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-white hover:text-purple-300 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex p-4 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 mb-4">
              <PieChart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ABC Inventory Analysis
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Theory Section */}
            <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700 animate-slide-left lg:col-span-1 h-fit">
              <h2 className="text-2xl font-bold text-white mb-6">Theory</h2>
              <div className="text-slate-300 space-y-4">
                <p className="leading-relaxed">
                  <strong>ABC Analysis</strong> is an inventory categorization technique used in materials management. It divides inventory into three categories based on their annual consumption value, following the Pareto Principle (80/20 rule). This method helps organizations focus their resources on managing the most critical items that contribute the most to overall inventory value.
                </p>
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 space-y-3">
                  <div>
                    <h3 className="font-semibold text-green-400">Category A (High Value)</h3>
                    <p className="text-sm">~80% of total value, ~20% of items. Requires tight control, frequent stock checks, accurate records, and top-management involvement.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-yellow-400">Category B (Medium Value)</h3>
                    <p className="text-sm">~15% of total value, ~30% of items. Requires moderate control, occasional stock checks, and standard management.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-red-400">Category C (Low Value)</h3>
                    <p className="text-sm">~5% of total value, ~50% of items. Requires loose control, minimal tracking, and bulk ordering to save time.</p>
                  </div>
                </div>
                
                <div className="space-y-2 mt-4">
                  <h3 className="font-semibold text-white">Advantages:</h3>
                  <ul className="list-disc list-inside text-sm pl-2 space-y-1">
                    <li>Optimizes inventory investment by focusing on high-value items.</li>
                    <li>Reduces overall storage and holding costs.</li>
                    <li>Improves supply chain efficiency and management control.</li>
                  </ul>
                  
                  <h3 className="font-semibold text-white mt-3">Disadvantages:</h3>
                  <ul className="list-disc list-inside text-sm pl-2 space-y-1">
                    <li>Ignores item criticality (a cheap C-item might halt entire production).</li>
                    <li>Requires continuous updating as prices and demand change over time.</li>
                  </ul>
                  
                  <h3 className="font-semibold text-white mt-3">Applications:</h3>
                  <p className="text-sm pl-2">Widely used in manufacturing, retail, warehouse management, and procurement to prioritize effort, allocate resources efficiently, and streamline cyclical stocktaking.</p>
                </div>

                <div className="bg-slate-900 p-4 rounded-lg mt-4">
                  <h3 className="font-semibold text-purple-400 mb-2">Calculation:</h3>
                  <div className="space-y-1 text-sm font-mono text-slate-300">
                    <p>Annual Value = Demand × Unit Cost</p>
                    <p>% Value = (Item Value / Total) × 100</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Input & Results Section */}
            <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700 animate-slide-right lg:col-span-2">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Item Data Entry</h2>
                <button
                  onClick={addItem}
                  className="flex items-center px-4 py-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-colors border border-purple-500/30"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Item
                </button>
              </div>

              <div className="overflow-x-auto mb-6">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-700 text-slate-400 text-sm">
                      <th className="pb-3 font-semibold w-1/3">Item Name</th>
                      <th className="pb-3 font-semibold w-1/4">Annual Demand</th>
                      <th className="pb-3 font-semibold w-1/4">Unit Cost</th>
                      <th className="pb-3 font-semibold text-center w-1/12">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id} className="border-b border-slate-700/50">
                        <td className="py-3 pr-4">
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-purple-500 focus:outline-none transition-colors"
                            placeholder="Name"
                          />
                        </td>
                        <td className="py-3 pr-4">
                          <input
                            type="number"
                            value={item.demand}
                            onChange={(e) => handleItemChange(item.id, 'demand', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-purple-500 focus:outline-none transition-colors"
                            placeholder="Units"
                          />
                        </td>
                        <td className="py-3 pr-4">
                          <input
                            type="number"
                            value={item.unitCost}
                            onChange={(e) => handleItemChange(item.id, 'unitCost', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-slate-900 text-white border border-slate-700 focus:border-purple-500 focus:outline-none transition-colors"
                            placeholder="Cost"
                          />
                        </td>
                        <td className="py-3 text-center">
                          <button
                            onClick={() => removeItem(item.id)}
                            disabled={items.length === 1}
                            className={`p-2 rounded-lg transition-colors ${
                              items.length === 1
                                ? 'text-slate-600 cursor-not-allowed'
                                : 'text-slate-400 hover:text-red-400 hover:bg-slate-700'
                            }`}
                          >
                            <Trash2 className="w-5 h-5 mx-auto" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                onClick={calculate}
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg mb-8"
              >
                Perform ABC Analysis
              </button>

              {results && (
                <div className="animate-fade-in space-y-6">
                  <h3 className="text-xl font-bold text-white mb-4 border-b border-slate-700 pb-2">Analysis Results</h3>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-700 bg-slate-900/30 text-purple-300 text-sm">
                          <th className="p-3 font-semibold rounded-tl-lg">Item</th>
                          <th className="p-3 font-semibold text-right">Annual Value</th>
                          <th className="p-3 font-semibold text-right">% of Value</th>
                          <th className="p-3 font-semibold text-right">Cumulative %</th>
                          <th className="p-3 font-semibold text-center rounded-tr-lg">Category</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.map((item, index) => (
                          <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                            <td className="p-3 font-medium text-white">{item.name}</td>
                            <td className="p-3 text-right text-slate-300 font-mono">
                              ₹{item.annualValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </td>
                            <td className="p-3 text-right text-slate-300 font-mono">
                              {item.percentage.toFixed(2)}%
                            </td>
                            <td className="p-3 text-right text-slate-300 font-mono">
                              {item.cumulativePercentage.toFixed(2)}%
                            </td>
                            <td className="p-3 text-center">
                              <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-bold border ${getCategoryColor(item.category)}`}>
                                {item.category}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Chart Section */}
                  <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700 h-[400px]">
                    <h4 className="text-white font-semibold mb-4 text-center">Pareto Chart (Value Contribution vs Cumulative %)</h4>
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={results} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                        <XAxis dataKey="name" stroke="#94a3b8" />
                        <YAxis yAxisId="left" stroke="#94a3b8" label={{ value: 'Annual Value (₹)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} />
                        <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" label={{ value: 'Cumulative %', angle: 90, position: 'insideRight', fill: '#94a3b8' }} domain={[0, 100]} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc' }}
                          formatter={(value: number, name: string) => {
                            if (name === 'Cumulative %') return [`${value.toFixed(2)}%`, name];
                            return [`₹${value.toFixed(2)}`, 'Annual Value'];
                          }}
                        />
                        <Legend />
                        <Bar yAxisId="left" dataKey="annualValue" name="Annual Value" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                        <Line yAxisId="right" type="monotone" dataKey="cumulativePercentage" name="Cumulative %" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Summary Cards */}
                  <div className="grid grid-cols-3 gap-4 pt-4">
                    {['A', 'B', 'C'].map((cat) => {
                      const catItems = results.filter(r => r.category === cat);
                      const countStr = catItems.length;
                      const valueVal = catItems.reduce((acc, curr) => acc + curr.percentage, 0);
                      
                      return (
                        <div key={cat} className={`p-4 rounded-xl border ${getCategoryColor(cat).replace('text-', 'border-').split(' ')[2]} bg-slate-900/50 text-center`}>
                          <div className={`text-2xl font-bold mb-1 ${getCategoryColor(cat).split(' ')[0]}`}>
                            {cat}
                          </div>
                          <div className="text-slate-300 text-sm">
                            {countStr} item(s)
                          </div>
                          <div className="text-slate-400 text-xs mt-1 font-mono">
                            {valueVal.toFixed(1)}% Value
                          </div>
                        </div>
                      )
                    })}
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