import { Calculator, Package, AlertTriangle, TrendingUp, PieChart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const models = [
  {
    id: 'eoq-constant',
    title: 'EOQ with Constant Demand',
    description: 'Calculate optimal order quantity with constant demand rate',
    icon: Calculator,
    color: 'from-blue-500 to-blue-600',
    hoverColor: 'hover:from-blue-600 hover:to-blue-700',
  },
  {
    id: 'production-model',
    title: 'Production Model',
    description: 'Economic batch quantity with gradual supply',
    icon: Package,
    color: 'from-green-500 to-green-600',
    hoverColor: 'hover:from-green-600 hover:to-green-700',
  },
  {
    id: 'eoq-shortage',
    title: 'EOQ with Shortage',
    description: 'Optimal order quantity allowing shortages',
    icon: AlertTriangle,
    color: 'from-orange-500 to-orange-600',
    hoverColor: 'hover:from-orange-600 hover:to-orange-700',
  },
  {
    id: 'eoq-gradual-shortage',
    title: 'EOQ with Gradual Supply & Shortage',
    description: 'Production model with shortage allowed',
    icon: TrendingUp,
    color: 'from-red-500 to-red-600',
    hoverColor: 'hover:from-red-600 hover:to-red-700',
  },
  {
    id: 'abc-analysis',
    title: 'ABC Inventory Analysis',
    description: 'Categorize inventory items based on their annual consumption value',
    icon: PieChart,
    color: 'from-purple-500 to-purple-600',
    hoverColor: 'hover:from-purple-600 hover:to-purple-700',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-slide-down">
            Deterministic Inventory Models
          </h1>
          <p className="text-xl text-slate-300 animate-slide-up">
            Select a model to calculate optimal inventory parameters
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {models.map((model, index) => {
            const Icon = model.icon;
            return (
              <div
                key={model.id}
                className="group cursor-pointer animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => navigate(`/model/${model.id}`)}
              >
                <div className="relative overflow-hidden rounded-2xl bg-slate-800 p-8 shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-3xl border border-slate-700 hover:border-slate-600">
                  <div className={`absolute inset-0 bg-gradient-to-r ${model.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                  <div className="relative z-10">
                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${model.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3 transition-all duration-300">
                      {model.title}
                    </h3>

                    <p className="text-slate-400 leading-relaxed">
                      {model.description}
                    </p>

                    <div className="mt-6 flex items-center text-slate-400 group-hover:text-white transition-colors duration-300">
                      <span className="text-sm font-semibold">Calculate Now</span>
                      <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
