import { Calendar, TrendingUp, Target, Lightbulb, Mountain, Trophy, Award, BookOpen, Users, Heart, Star, Zap } from 'lucide-react';

export function Journey() {
  const timelineEvents = [
    {
      year: 'Early Years',
      title: 'First Day of School',
      category: 'Beginning',
      icon: Calendar,
      description:
        'Walking through the gates of Holy Child\'s Academy for the first time was both exciting and nerve-wracking. Everything was new – the classrooms, the teachers, the faces around me. I remember feeling a mix of curiosity and uncertainty, but also excitement for the adventure ahead.',
      image: '/profile.jpg',
      color: 'from-blue-400 to-cyan-500',
      highlights: ['New environment', 'Meeting teachers', 'Making first friends', 'Learning routines'],
    },
    {
      year: 'Elementary',
      title: 'Challenges: Learning to Adapt',
      category: 'Challenges',
      icon: Mountain,
      description:
        'Adjusting to school routines was challenging. Balancing homework, projects, and extracurricular activities felt overwhelming at times. There were moments when subjects seemed difficult, and I struggled to keep up. But each challenge taught me resilience and the importance of perseverance.',
      image: '/classmate-2.jpg',
      color: 'from-orange-400 to-red-500',
      highlights: ['Time management', 'Study habits', 'Overcoming difficulties', 'Building discipline'],
    },
    {
      year: 'Middle School',
      title: 'Growth and Discovery',
      category: 'Experiences',
      icon: TrendingUp,
      description:
        'As the years progressed, I discovered my passions and strengths. Participating in school activities, making lasting friendships, and finding my voice in class discussions became highlights of my journey. I learned to embrace new experiences and step out of my comfort zone.',
      image: '/classmate-event.jpg',
      color: 'from-green-400 to-emerald-500',
      highlights: ['Finding passions', 'Building confidence', 'Leadership roles', 'Creative expression'],
    },
    {
      year: 'Achievement',
      title: 'Proud Moments',
      category: 'Achievements',
      icon: Trophy,
      description:
        'Whether it was receiving recognition for academic performance, completing a challenging project, or helping a classmate understand a difficult concept – these achievements, big and small, filled me with pride and motivated me to keep striving for excellence.',
      image: '/family-picture.jpg',
      color: 'from-yellow-400 to-amber-500',
      highlights: ['Academic awards', 'Project completion', 'Helping others', 'Personal bests'],
    },
    {
      year: 'Present',
      title: 'Lessons Learned',
      category: 'Lessons',
      icon: Lightbulb,
      description:
        'The most valuable lesson I\'ve learned is that education goes beyond textbooks. It\'s about developing character, building relationships, overcoming obstacles, and discovering who you are. Every experience, whether success or setback, has taught me something meaningful about life and myself.',
      image: '/classroom-picture.jpg',
      color: 'from-purple-400 to-pink-500',
      highlights: ['Character development', 'Life skills', 'Self-discovery', 'Wisdom gained'],
    },
    {
      year: 'Future',
      title: 'Looking Ahead',
      category: 'Goals',
      icon: Target,
      description:
        'As I continue my educational journey, I carry with me all the lessons, friendships, and experiences that have shaped me. I look forward to new challenges, opportunities to grow, and the chance to make a positive impact on the world around me. The future is bright and full of possibilities!',
      image: '/classmate-1.jpg',
      color: 'from-indigo-400 to-blue-500',
      highlights: ['New opportunities', 'Future goals', 'Continued growth', 'Making an impact'],
    },
  ];

  const learningStats = [
    { icon: BookOpen, value: '500+', label: 'Hours Studying', color: 'text-blue-500' },
    { icon: Users, value: '50+', label: 'Classmates', color: 'text-green-500' },
    { icon: Award, value: '20+', label: 'Achievements', color: 'text-yellow-500' },
    { icon: Heart, value: '∞', label: 'Memories', color: 'text-red-500' },
  ];

  return (
    <section id="journey" className="py-24 px-4 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll opacity-0 transition-all duration-1000 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#023E8A] dark:text-white mb-4">
            My Educational Journey
          </h2>
          <div className="w-24 h-1 bg-[#0077B6] mx-auto rounded-full mb-6" />
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            A timeline of experiences, challenges, achievements, and lessons that have shaped my path
          </p>
        </div>

        {/* Learning Stats */}
        <div className="animate-on-scroll opacity-0 transition-all duration-1000 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {learningStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-700 p-6 rounded-2xl shadow-lg text-center transform hover:scale-105 transition-all duration-300"
                >
                  <Icon className={`w-10 h-10 ${stat.color} mx-auto mb-3`} />
                  <div className="text-3xl font-bold text-gray-800 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#0077B6] via-[#023E8A] to-[#0077B6] transform -translate-x-1/2" />

          {timelineEvents.map((event, index) => {
            const Icon = event.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`animate-on-scroll opacity-0 transition-all duration-1000 mb-16 md:mb-24 relative ${
                  isEven ? 'md:pr-1/2' : 'md:pl-1/2 md:text-right'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Timeline dot with pulse animation */}
                <div className="hidden md:block absolute left-1/2 top-8 w-6 h-6 bg-white dark:bg-gray-900 border-4 border-[#0077B6] rounded-full transform -translate-x-1/2 z-10 animate-pulse" />

                <div
                  className={`md:w-[calc(100%-3rem)] ${
                    isEven ? 'md:mr-12' : 'md:ml-12'
                  }`}
                >
                  <div className="bg-white dark:bg-gray-700 rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300">
                    <div className={`h-2 bg-gradient-to-r ${event.color}`} />
                    
                    <div className="p-6">
                      <div className={`flex items-center gap-3 mb-4 ${isEven ? '' : 'md:justify-end'}`}>
                        <div className={`bg-gradient-to-r ${event.color} p-3 rounded-full shadow-lg`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-[#0077B6] dark:text-[#4CB5F5]">
                            {event.year}
                          </span>
                          <span className="mx-2 text-gray-400">•</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {event.category}
                          </span>
                        </div>
                      </div>

                      <h3 className={`text-2xl font-bold text-gray-800 dark:text-white mb-4 ${isEven ? '' : 'md:text-right'}`}>
                        {event.title}
                      </h3>

                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-64 object-cover rounded-lg mb-4 shadow-md"
                      />

                      <p className={`text-gray-700 dark:text-gray-300 leading-relaxed mb-4 ${isEven ? '' : 'md:text-right'}`}>
                        {event.description}
                      </p>

                      {/* Highlights */}
                      <div className={`flex flex-wrap gap-2 ${isEven ? '' : 'md:justify-end'}`}>
                        {event.highlights.map((highlight, hIndex) => (
                          <span
                            key={hIndex}
                            className="px-3 py-1 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-full text-xs font-medium"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Key Takeaways */}
        <div className="animate-on-scroll opacity-0 transition-all duration-1000 mt-16 bg-gradient-to-br from-[#0077B6] to-[#023E8A] rounded-2xl p-8 md:p-12 text-white">
          <h3 className="text-3xl font-bold mb-6 text-center">Key Takeaways from My Journey</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-3">💪</div>
              <h4 className="text-xl font-bold mb-2">Perseverance</h4>
              <p className="text-white/90">
                Every challenge is an opportunity to grow stronger and more resilient
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-3">🤝</div>
              <h4 className="text-xl font-bold mb-2">Collaboration</h4>
              <p className="text-white/90">
                Working together and supporting each other creates amazing results
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-3">🌟</div>
              <h4 className="text-xl font-bold mb-2">Continuous Growth</h4>
              <p className="text-white/90">
                Learning never stops – there's always something new to discover
              </p>
            </div>
          </div>
        </div>

        {/* Skills Developed */}
        <div className="animate-on-scroll opacity-0 transition-all duration-1000 mt-16">
          <h3 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
            Skills & Qualities Developed
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Star, label: 'Critical Thinking' },
              { icon: Users, label: 'Teamwork' },
              { icon: Zap, label: 'Problem Solving' },
              { icon: Heart, label: 'Empathy' },
              { icon: BookOpen, label: 'Research Skills' },
              { icon: Target, label: 'Goal Setting' },
              { icon: Lightbulb, label: 'Creativity' },
              { icon: Award, label: 'Leadership' },
            ].map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-700 p-4 rounded-xl shadow-md text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <Icon className="w-8 h-8 text-[#0077B6] mx-auto mb-2" />
                  <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{skill.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
