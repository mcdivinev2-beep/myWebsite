import { BookOpen, Users, Award, Globe, Heart, Shield, Lightbulb, Target, Building2, GraduationCap } from 'lucide-react';

export function School() {
  const schoolValues = [
    {
      icon: Heart,
      title: 'Love & Compassion',
      description: 'Nurturing a caring and supportive community',
      color: 'from-red-400 to-pink-500',
    },
    {
      icon: Shield,
      title: 'Faith & Integrity',
      description: 'Building character through Christian values',
      color: 'from-blue-400 to-indigo-500',
    },
    {
      icon: Lightbulb,
      title: 'Knowledge & Wisdom',
      description: 'Pursuing academic excellence and critical thinking',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: Target,
      title: 'Service & Leadership',
      description: 'Preparing future leaders who serve others',
      color: 'from-green-400 to-emerald-500',
    },
  ];

  const facilities = [
    { name: 'Modern Classrooms', icon: Building2 },
    { name: 'Science Laboratory', icon: Lightbulb },
    { name: 'Computer Lab', icon: Globe },
    { name: 'Library', icon: BookOpen },
    { name: 'Sports Facilities', icon: Award },
    { name: 'Chapel', icon: Heart },
  ];

  const subjects = [
    { name: 'Mathematics', emoji: '🔢' },
    { name: 'Science', emoji: '🔬' },
    { name: 'English', emoji: '📚' },
    { name: 'Filipino', emoji: '🇵🇭' },
    { name: 'History', emoji: '📜' },
    { name: 'Arts', emoji: '🎨' },
    { name: 'Music', emoji: '🎵' },
    { name: 'P.E.', emoji: '⚽' },
  ];

  return (
    <section id="school" className="py-24 px-4 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll opacity-0 transition-all duration-1000 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#023E8A] dark:text-white mb-4">
            My School
          </h2>
          <div className="w-24 h-1 bg-[#0077B6] mx-auto rounded-full mb-6" />
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Holy Child's Academy, Pagadian City – Where dreams take flight and futures are built
          </p>
        </div>

        <div className="animate-on-scroll opacity-0 transition-all duration-1000 delay-200 mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
            <img
              src="/classroom-picture.jpg"
              alt="Holy Child's Academy"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 z-20 p-8 text-white">
              <div className="flex items-center gap-3 mb-2">
                <GraduationCap className="w-10 h-10" />
                <h3 className="text-3xl font-bold">Holy Child's Academy</h3>
              </div>
              <p className="text-lg">Pagadian City, Philippines</p>
              <p className="text-sm mt-2 text-white/90">Educating Hearts and Minds Since [Year]</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="animate-on-scroll opacity-0 transition-all duration-1000 delay-300">
            <div className="bg-gradient-to-br from-[#0077B6] to-[#023E8A] p-8 rounded-2xl shadow-xl text-white h-full">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <BookOpen className="w-7 h-7" />
                About the School
              </h3>
              <p className="text-white/90 leading-relaxed mb-4">
                Holy Child's Academy is more than just a school – it's a community where
                students are nurtured academically, spiritually, and socially. The school
                is dedicated to forming young minds with strong values and excellent
                education.
              </p>
              <p className="text-white/90 leading-relaxed mb-6">
                With passionate teachers, supportive staff, and a vibrant student
                community, HCA provides the perfect environment for growth and learning.
              </p>
              <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                <p className="text-sm font-semibold mb-2">School Mission:</p>
                <p className="text-sm text-white/90 italic">
                  "To provide quality Catholic education that develops the whole person – intellectually, morally, and spiritually."
                </p>
              </div>
            </div>
          </div>

          <div className="animate-on-scroll opacity-0 transition-all duration-1000 delay-400">
            <img
              src="/classmate-1.jpg"
              alt="Classroom environment"
              className="rounded-2xl shadow-xl w-full h-full object-cover min-h-[300px]"
            />
          </div>
        </div>

        {/* School Values */}
        <div className="animate-on-scroll opacity-0 transition-all duration-1000 mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
            School Core Values
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {schoolValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
                >
                  <div className={`bg-gradient-to-br ${value.color} p-6 text-center`}>
                    <Icon className="w-12 h-12 text-white mx-auto mb-2" />
                    <h4 className="text-white font-bold text-lg">{value.title}</h4>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 dark:text-gray-300 text-sm text-center leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <div className="animate-on-scroll opacity-0 transition-all duration-1000 delay-500 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-300">
            <div className="bg-[#0077B6] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
              Quality Education
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Comprehensive curriculum designed for excellence
            </p>
          </div>

          <div className="animate-on-scroll opacity-0 transition-all duration-1000 delay-600 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-300">
            <div className="bg-[#0077B6] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
              Strong Community
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Supportive environment fostering growth
            </p>
          </div>

          <div className="animate-on-scroll opacity-0 transition-all duration-1000 delay-700 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-300">
            <div className="bg-[#0077B6] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
              Achievement Focus
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Celebrating success and personal growth
            </p>
          </div>

          <div className="animate-on-scroll opacity-0 transition-all duration-1000 delay-800 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-300">
            <div className="bg-[#0077B6] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
              Holistic Development
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Nurturing mind, body, and spirit
            </p>
          </div>
        </div>

        {/* Facilities */}
        <div className="animate-on-scroll opacity-0 transition-all duration-1000 mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
            School Facilities
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-700 p-4 rounded-xl shadow-md text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <Icon className="w-8 h-8 text-[#0077B6] mx-auto mb-2" />
                  <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{facility.name}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Subjects */}
        <div className="animate-on-scroll opacity-0 transition-all duration-1000">
          <h3 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
            Subjects I Study
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {subjects.map((subject, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#0077B6] to-[#023E8A] p-6 rounded-xl shadow-lg text-white text-center transform hover:scale-110 transition-all duration-300"
              >
                <div className="text-4xl mb-2">{subject.emoji}</div>
                <p className="font-semibold">{subject.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
