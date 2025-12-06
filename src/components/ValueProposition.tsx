import { Check } from 'lucide-react';

const benefits = [
  'Fewer middlemen → fair pricing for all',
  'Support local agriculture and farmers',
  'Reduce waste through demand-based harvest',
  'Safe, fresh, chemical-free food',
];

export default function ValueProposition() {
  return (
    <section className="py-24 bg-gradient-to-br from-emerald-50 to-green-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-green-500 rounded-3xl blur-2xl opacity-20"></div>
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                <div className="grid grid-cols-2">
                  <div className="p-8 bg-gradient-to-br from-emerald-500 to-green-600 text-white">
                    <div className="text-5xl mb-4">👨‍🌾</div>
                    <div className="text-2xl font-bold mb-2">Farmers</div>
                    <div className="text-emerald-100">Fair earnings</div>
                    <div className="text-emerald-100">Direct sales</div>
                    <div className="text-emerald-100">Zero commission</div>
                  </div>
                  <div className="p-8 bg-gradient-to-br from-amber-500 to-yellow-600 text-white">
                    <div className="text-5xl mb-4">👨‍👩‍👧‍👦</div>
                    <div className="text-2xl font-bold mb-2">Consumers</div>
                    <div className="text-amber-100">Lower prices</div>
                    <div className="text-amber-100">Fresh produce</div>
                    <div className="text-amber-100">Full traceability</div>
                  </div>
                </div>
                <div className="p-8 bg-white">
                  <div className="flex items-center justify-center space-x-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                      <span className="text-2xl">🤝</span>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-gray-900">Direct Connection</div>
                      <div className="text-sm text-gray-600">No Middlemen</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              A Better Way to{' '}
              <span className="text-emerald-600">Buy & Sell</span> Produce
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              VelanX creates a win-win marketplace where farmers get fair compensation and consumers access fresh, affordable produce without unnecessary markups.
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 group"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                    <Check className="w-4 h-4 text-emerald-600 group-hover:text-white transition-colors" strokeWidth={3} />
                  </div>
                  <span className="text-lg text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-white rounded-2xl shadow-lg border border-emerald-100">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">🌱</div>
                <div>
                  <div className="font-bold text-gray-900">Sustainability First</div>
                  <div className="text-gray-600">Supporting eco-friendly farming practices</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}