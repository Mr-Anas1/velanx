import { Sprout, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function ComingSoonHero() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const launchDate = new Date('2025-03-01T00:00:00').getTime();
      const now = new Date().getTime();
      const difference = launchDate - now;

      if (difference > 0) {
        setDays(Math.floor(difference / (1000 * 60 * 60 * 24)));
        setHours(Math.floor((difference / (1000 * 60 * 60)) % 24));
        setMinutes(Math.floor((difference / 1000 / 60) % 60));
        setSeconds(Math.floor((difference / 1000) % 60));
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-emerald-50 via-white to-amber-50 overflow-hidden min-h-screen flex flex-col">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <nav className="relative container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sprout className="w-8 h-8 text-emerald-600" strokeWidth={2.5} />
            <span className="text-2xl font-bold text-gray-900">VelanX</span>
          </div>
          <div className="text-sm font-medium text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
            Coming Soon
          </div>
        </div>
      </nav>

      <div className="relative container mx-auto px-6 py-20 lg:py-32 flex-1 flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-block lg:inline-block">
                <span className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  <span>Launching in Q1 2025</span>
                </span>
              </div>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Fresh Food. Fair Prices.{' '}
              <span className="text-emerald-600">Coming Soon.</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-xl lg:max-w-none">
              VelanX is revolutionizing farm-to-table commerce. Be among the first to experience direct connections with local farmers, transparent sourcing, and unbeatable freshness.
            </p>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 max-w-xl">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Launch Countdown</h3>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-emerald-600 mb-2">{String(days).padStart(2, '0')}</div>
                  <div className="text-sm text-gray-600 font-medium">Days</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">{String(hours).padStart(2, '0')}</div>
                  <div className="text-sm text-gray-600 font-medium">Hours</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-600 mb-2">{String(minutes).padStart(2, '0')}</div>
                  <div className="text-sm text-gray-600 font-medium">Minutes</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-600 mb-2">{String(seconds).padStart(2, '0')}</div>
                  <div className="text-sm text-gray-600 font-medium">Seconds</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="group px-8 py-4 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-all hover:shadow-xl font-semibold text-lg flex items-center justify-center space-x-2">
                <Mail className="w-5 h-5" />
                <span>Get Early Access</span>
              </button>
              <button className="px-8 py-4 bg-white border-2 border-emerald-600 text-emerald-600 rounded-full hover:bg-emerald-50 transition-all font-semibold text-lg">
                Learn More
              </button>
            </div>

            <p className="text-sm text-gray-600">
              Early sign-up users get <span className="font-bold text-emerald-600">free delivery</span> on their first 3 orders
            </p>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-amber-400 rounded-3xl blur-3xl opacity-20"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-square bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center">
                    <span className="text-6xl">🥬</span>
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl flex items-center justify-center">
                    <span className="text-6xl">🥕</span>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-square bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center">
                    <span className="text-6xl">🍅</span>
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl flex items-center justify-center">
                    <span className="text-6xl">🌽</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between bg-gradient-to-r from-emerald-50 to-amber-50 rounded-xl p-4 border border-emerald-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    V
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">Launching Soon</div>
                    <div className="text-xs text-gray-600">Direct from Farmers</div>
                  </div>
                </div>
                <div className="text-emerald-600 font-bold animate-pulse">→</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}