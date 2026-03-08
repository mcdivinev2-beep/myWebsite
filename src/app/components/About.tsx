import { Heart, Star, Sparkles, Music, Palette, Book, Users, Smile, Target, Award } from 'lucide-react';

export function About() {
  const interests = [
    { icon: Book, label: 'Reading', color: 'from-blue-400 to-blue-600' },
    { icon: Music, label: 'Music', color: 'from-purple-400 to-purple-600' },
    { icon: Palette, label: 'Arts', color: 'from-pink-400 to-pink-600' },
    { icon: Users, label: 'Friends', color: 'from-green-400 to-green-600' },
  ];

  const values = [
    { icon: Heart, title: 'Compassion', description: 'Caring for others and showing empathy' },
    { icon: Star, title: 'Excellence', description: 'Striving to do my best in everything' },
    { icon: Sparkles, title: 'Creativity', description: 'Thinking outside the box' },
    { icon: Smile, title: 'Positivity', description: 'Maintaining a cheerful outlook' },
    { icon: Target, title: 'Focus', description: 'Staying dedicated to my goals' },
    { icon: Award, title: 'Integrity', description: 'Being honest and trustworthy' },
  ];

  return (
    <section id="about" className="py-24 px-4 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll opacity-0 transition-all duration-1000 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#023E8A] dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-[#0077B6] mx-auto rounded-full" />
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Get to know the person behind the journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-on-scroll opacity-0 transition-all duration-1000 delay-200">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#0077B6] to-[#023E8A] rounded-2xl blur-lg opacity-30" />
              <img
                src="/profile.jpg"
                alt="Princess Magda"
                className="relative rounded-2xl shadow-2xl w-full object-cover h-[500px]"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#0077B6] text-white p-6 rounded-2xl shadow-xl">
                <p className="text-3xl font-bold">Student</p>
                <p className="text-sm">Holy Child's Academy</p>
              </div>
            </div>
          </div>

          <div className="animate-on-scroll opacity-0 transition-all duration-1000 delay-400">
            <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
              Hello! I'm Princess Magda R. Canoy
            </h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              A student at Holy Child's Academy in Pagadian City, where every day brings
              new opportunities to learn, grow, and discover more about myself and the
              world around me. My educational journey has been filled with incredible
              moments that have shaped who I am today.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              From overcoming challenges to celebrating achievements, each experience has
              taught me valuable lessons about perseverance, friendship, and the joy of
              learning. This website is my story – a collection of memories, milestones,
              and meaningful moments from my school years.
            </p>

            {/* Quick Facts */}
            <div className="bg-gradient-to-br from-[#0077B6] to-[#023E8A] p-6 rounded-xl text-white mb-8">
              <h4 className="text-xl font-bold mb-4">Quick Facts</h4>
              <div className="space-y-2">
                <p className="flex items-center gap-2">
                  <span className="font-semibold">Name:</span> Princess Magda R. Canoy
                </p>
                <p className="flex items-center gap-2">
                  <span className="font-semibold">School:</span> Holy Child's Academy
                </p>
                <p className="flex items-center gap-2">
                  <span className="font-semibold">Location:</span> Pagadian City
                </p>
                <p className="flex items-center gap-2">
                  <span className="font-semibold">Motto:</span> "Learn, Grow, Inspire"
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                <Heart className="w-8 h-8 text-[#0077B6] mx-auto mb-3" />
                <p className="text-gray-600 dark:text-gray-300 text-sm">Passionate Learner</p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                <Star className="w-8 h-8 text-[#0077B6] mx-auto mb-3" />
                <p className="text-gray-600 dark:text-gray-300 text-sm">Goal Oriented</p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                <Sparkles className="w-8 h-8 text-[#0077B6] mx-auto mb-3" />
                <p className="text-gray-600 dark:text-gray-300 text-sm">Creative Thinker</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interests Section */}
        <div className="animate-on-scroll opacity-0 transition-all duration-1000 mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
            My Interests & Hobbies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {interests.map((interest, index) => {
              const Icon = interest.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-700 p-8 rounded-2xl shadow-lg text-center transform hover:scale-110 transition-all duration-300 hover:shadow-2xl"
                >
                  <div className={`bg-gradient-to-br ${interest.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-gray-800 dark:text-white font-semibold">{interest.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Core Values */}
        <div className="animate-on-scroll opacity-0 transition-all duration-1000">
          <h3 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
            My Core Values
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="bg-[#0077B6] w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                    {value.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quote Section */}
        <div className="animate-on-scroll opacity-0 transition-all duration-1000 mt-16 text-center">
          <div className="bg-gradient-to-r from-[#0077B6] to-[#023E8A] p-12 rounded-2xl shadow-2xl max-w-4xl mx-auto">
            <div className="text-6xl text-white/30 mb-4">"</div>
            <p className="text-2xl md:text-3xl text-white font-semibold italic mb-4">
              Education is not the filling of a pail, but the lighting of a fire.
            </p>
            <p className="text-white/80">- William Butler Yeats</p>
          </div>
        </div>
      </div>
    </section>
  );
}
