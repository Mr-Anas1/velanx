import { Tractor, Leaf, MapPin, ShoppingCart } from 'lucide-react';

const features = [
  {
    icon: Tractor,
    title: 'Direct from Farmers',
    description: 'No intermediaries, farmers earn more and consumers pay less.',
    color: 'from-emerald-500 to-green-600',
  },
  {
    icon: Leaf,
    title: 'Fresh & Organic Options',
    description: 'Local, sustainably grown produce delivered to your doorstep.',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: MapPin,
    title: 'Traceability & Transparency',
    description: 'Know where your food comes from — farm origin, harvest date, and farmer profile.',
    color: 'from-amber-500 to-yellow-600',
  },
  {
    icon: ShoppingCart,
    title: 'Easy Ordering & Secure Payments',
    description: 'Simple marketplace experience with easy order tracking.',
    color: 'from-yellow-500 to-amber-600',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose VelanX?
          </h2>
          <p className="text-xl text-gray-600">
            Experience the future of farm-fresh produce with transparency, quality, and fairness at every step.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-emerald-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}