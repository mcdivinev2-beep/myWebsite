import { useState } from 'react';
import { Mail, CheckCircle, Bell, Gift, Users, Zap } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  const benefits = [
    { icon: Bell, text: 'Latest updates on my journey' },
    { icon: Gift, text: 'Inspiring stories and reflections' },
    { icon: Users, text: 'Join a community of learners' },
    { icon: Zap, text: 'Tips and study resources' },
  ];

  return (
    <section className="py-24 px-4 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll opacity-0 transition-all duration-1000">
          <div className="bg-gradient-to-r from-[#0077B6] to-[#023E8A] rounded-2xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="inline-block p-4 bg-white/20 rounded-full mb-4">
                  <Mail className="w-16 h-16" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Stay Connected with My Journey!
                </h2>
                <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
                  Subscribe to receive updates about my educational journey, new achievements, inspiring stories, and lessons learned along the way.
                </p>
              </div>

              {/* Benefits Grid */}
              <div className="grid md:grid-cols-4 gap-4 mb-8">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={index}
                      className="bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center transform hover:scale-105 transition-all duration-300"
                    >
                      <Icon className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm text-white/90">{benefit.text}</p>
                    </div>
                  );
                })}
              </div>

              {!subscribed ? (
                <div className="max-w-2xl mx-auto">
                  <form onSubmit={handleSubmit}>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="flex-1 px-6 py-4 rounded-full text-gray-800 focus:outline-none focus:ring-4 focus:ring-white/50 transition-all duration-300"
                        required
                      />
                      <button
                        type="submit"
                        className="px-8 py-4 bg-white text-[#0077B6] rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap"
                      >
                        Subscribe Now
                      </button>
                    </div>
                  </form>
                  <p className="text-center text-white/70 text-sm mt-4">
                    Join 100+ subscribers • Unsubscribe anytime • No spam, ever!
                  </p>
                </div>
              ) : (
                <div className="max-w-md mx-auto bg-white/20 backdrop-blur-sm p-6 rounded-2xl">
                  <div className="flex items-center justify-center gap-3 text-lg">
                    <CheckCircle className="w-8 h-8" />
                    <div>
                      <p className="font-bold">Thank you for subscribing!</p>
                      <p className="text-sm text-white/90">Check your email for confirmation</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Social Proof */}
              <div className="mt-8 flex items-center justify-center gap-8 text-sm">
                <div className="text-center">
                  <div className="text-2xl font-bold">100+</div>
                  <div className="text-white/70">Subscribers</div>
                </div>
                <div className="h-12 w-px bg-white/30" />
                <div className="text-center">
                  <div className="text-2xl font-bold">50+</div>
                  <div className="text-white/70">Updates Shared</div>
                </div>
                <div className="h-12 w-px bg-white/30" />
                <div className="text-center">
                  <div className="text-2xl font-bold">95%</div>
                  <div className="text-white/70">Engagement Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Section */}
        <div className="animate-on-scroll opacity-0 transition-all duration-1000 mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">★</span>
              ))}
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
              "Princess's journey is truly inspiring! Her dedication to learning motivates me every day."
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-semibold">- Maria S.</p>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">★</span>
              ))}
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
              "Love reading about her experiences and the lessons she shares. Very relatable content!"
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-semibold">- Juan D.</p>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">★</span>
              ))}
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
              "A wonderful reminder that every student's journey is unique and valuable. Keep sharing!"
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-semibold">- Lisa P.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
