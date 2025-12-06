import { Mail, Check } from 'lucide-react';
import { useState } from 'react';

export default function EarlyAccessForm() {
  const [email, setEmail] = useState('');
  const [userType, setUserType] = useState('consumer');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section className="py-24 bg-gradient-to-br from-emerald-600 via-green-600 to-emerald-700 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-400 rounded-full blur-3xl opacity-20"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Be the First to Know
          </h2>

          <p className="text-xl text-emerald-100 mb-12">
            Join our waitlist and get exclusive early-access benefits when VelanX launches
          </p>

          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <div className="flex items-center justify-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <Mail className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-gray-700 font-semibold">Join 5,000+ on our waitlist</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    value="consumer"
                    checked={userType === 'consumer'}
                    onChange={(e) => setUserType(e.target.value)}
                    className="w-4 h-4 text-emerald-600"
                  />
                  <span className="text-gray-700 font-medium">I'm a Consumer</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    value="farmer"
                    checked={userType === 'farmer'}
                    onChange={(e) => setUserType(e.target.value)}
                    className="w-4 h-4 text-emerald-600"
                  />
                  <span className="text-gray-700 font-medium">I'm a Farmer</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    value="partner"
                    checked={userType === 'partner'}
                    onChange={(e) => setUserType(e.target.value)}
                    className="w-4 h-4 text-emerald-600"
                  />
                  <span className="text-gray-700 font-medium">I'm a Partner</span>
                </label>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-6 py-3 bg-gray-50 border-2 border-gray-200 rounded-full focus:outline-none focus:border-emerald-500 transition-colors"
                />
                <button
                  type="submit"
                  disabled={submitted}
                  className={`px-8 py-3 rounded-full font-semibold transition-all ${
                    submitted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg'
                  }`}
                >
                  {submitted ? (
                    <span className="flex items-center space-x-2">
                      <Check className="w-5 h-5" />
                      <span>Joined!</span>
                    </span>
                  ) : (
                    'Get Access'
                  )}
                </button>
              </div>

              <p className="text-sm text-gray-600">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600 mb-1">Free Delivery</div>
                  <div className="text-xs text-gray-600">First 3 orders</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">Early Pricing</div>
                  <div className="text-xs text-gray-600">Lifetime discount</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600 mb-1">Beta Access</div>
                  <div className="text-xs text-gray-600">Day one launch</div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 text-emerald-100 text-sm">
            Expected launch: <span className="font-bold">March 2025</span>
          </p>
        </div>
      </div>
    </section>
  );
}