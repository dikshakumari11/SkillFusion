import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CategoryCard from '../components/CategoryCard';

const Home = () => {
    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="container mx-auto px-6 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-slide-in-left">
                        <h1 className="text-6xl font-extrabold mb-6 leading-tight">
                            <span className="gradient-text">Learn, Teach, Grow</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Connect with peers to exchange skills, find mentors, and build your expertise through interactive learning sessions
                        </p>
                        <div className="flex gap-4">
                            <Link to="/signup" className="btn-primary text-lg px-8 py-4 hover-glow">
                                Get Started Free
                            </Link>
                            <Link to="/skills" className="btn-secondary text-lg px-8 py-4">
                                Explore Skills
                            </Link>
                        </div>
                    </div>
                    <div className="animate-slide-in-right flex justify-center">
                        <img
                            src="/hero-image.png"
                            alt="People learning and teaching skills"
                            className="rounded-2xl shadow-2xl animate-float max-w-sm lg:max-w-md"
                        />
                    </div>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-20">
                    {[
                        { number: '10K+', label: 'Active Learners' },
                        { number: '500+', label: 'Skills Available' },
                        { number: '50K+', label: 'Sessions Completed' },
                        { number: '4.8★', label: 'Average Rating' }
                    ].map((stat, idx) => (
                        <div key={idx} className="glass-card text-center">
                            <div className="text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                            <div className="text-gray-600">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Skill Categories Section */}
            <section className="container mx-auto px-6 py-16">
                <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
                    Popular Skill Categories
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    <CategoryCard icon="💻" name="Programming" skillCount={120} color="purple" />
                    <CategoryCard icon="🎨" name="Design" skillCount={85} color="pink" />
                    <CategoryCard icon="📊" name="Business" skillCount={95} color="blue" />
                    <CategoryCard icon="📸" name="Photography" skillCount={60} color="orange" />
                    <CategoryCard icon="🎵" name="Music" skillCount={45} color="indigo" />
                    <CategoryCard icon="💪" name="Fitness" skillCount={70} color="green" />
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="bg-white py-20">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-16 gradient-text">
                        Why Choose SkillFusion?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: '🎯 Smart Matching',
                                description: 'AI-powered algorithm finds the perfect match based on skills, availability, and learning goals'
                            },
                            {
                                title: '💬 Real-Time Chat',
                                description: 'Stay connected with instant messaging and notifications'
                            },
                            {
                                title: '📹 Video Sessions',
                                description: 'Learn face-to-face with built-in video calling'
                            },
                            {
                                title: '🏆 Gamification',
                                description: 'Earn points, badges, and level up as you learn and teach'
                            },
                            {
                                title: '⭐ Rating System',
                                description: 'Build trust with transparent feedback and ratings'
                            },
                            {
                                title: ' 📊 Track Progress',
                                description: 'Monitor your learning journey with detailed analytics'
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className="card hover-lift">
                                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="container mx-auto px-6 py-20">
                <h2 className="text-4xl font-bold text-center mb-16 gradient-text">
                    How It Works
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {[
                        { step: '1', icon: '👤', title: 'Create Profile', desc: 'Sign up and list your skills' },
                        { step: '2', icon: '🔍', title: 'Find Match', desc: 'Browse or get matched with peers' },
                        { step: '3', icon: '📅', title: 'Book Session', desc: 'Schedule a learning session' },
                        { step: '4', icon: '🎓', title: 'Learn & Grow', desc: 'Exchange skills and earn rewards' }
                    ].map((item, idx) => (
                        <div key={idx} className="text-center">
                            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg animate-bounce-subtle">
                                {item.step}
                            </div>
                            <div className="text-4xl mb-3">{item.icon}</div>
                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-6 py-20 text-center">
                <div className="glass-card max-w-3xl mx-auto">
                    <h2 className="text-4xl font-bold mb-6 gradient-text">
                        Ready to Start Your Learning Journey?
                    </h2>
                    <p className="text-xl text-gray-600 mb-8">
                        Join thousands of learners and teachers exchanging skills every day
                    </p>
                    <Link to="/signup" className="btn-primary text-lg px-10 py-4">
                        Sign Up Now - It's Free!
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
