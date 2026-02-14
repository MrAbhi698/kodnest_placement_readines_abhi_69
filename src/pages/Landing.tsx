
import { useNavigate } from 'react-router-dom';
import { Code2, Video, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Hero Section */}
            <header className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-primary">PlacementPrep</span>
                    </div>
                    <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
                        <a href="#features" className="hover:text-primary">Features</a>
                        <a href="#pricing" className="hover:text-primary">Pricing</a>
                        <a href="#about" className="hover:text-primary">About</a>
                    </nav>
                    <div className="flex gap-4">
                        <Button variant="ghost" onClick={() => navigate('/login')}>Log in</Button>
                        <Button variant="primary" onClick={() => navigate('/app')}>Get Started</Button>
                    </div>
                </div>
            </header>

            <main className="flex-grow">
                <section className="bg-white py-20 lg:py-32">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
                            Ace Your <span className="text-primary">Placement</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Practice, assess, and prepare for your dream job with our comprehensive placement readiness platform.
                        </p>
                        <div className="flex justify-center gap-4">
                            <Button
                                className="bg-primary text-white hover:bg-opacity-90 px-8 py-3 h-auto text-lg rounded-lg shadow-lg hover:shadow-xl transition-all"
                                onClick={() => navigate('/app')}
                            >
                                Get Started
                            </Button>
                            <Button
                                variant="secondary"
                                className="px-8 py-3 h-auto text-lg rounded-lg border-gray-300 hover:bg-gray-50"
                            >
                                Learn More
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section id="features" className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Feature 1 */}
                            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary">
                                    <Code2 size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Practice Problems</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Solve curated coding problems to strengthen your data structures and algorithms skills.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary">
                                    <Video size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Mock Interviews</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Experience real-world interview scenarios with AI-driven feedback and analysis.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary">
                                    <TrendingUp size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Track Progress</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Monitor your growth with detailed analytics and personalized roadmap recommendations.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Pricing Section */}
                <section id="pricing" className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
                            <p className="text-xl text-gray-600">Choose the plan that's right for your career journey.</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            {/* Free Plan */}
                            <div className="p-8 rounded-2xl border border-gray-200 hover:border-primary/50 transition-colors">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Free</h3>
                                <p className="text-gray-500 mb-6">Perfect for getting started</p>
                                <div className="text-4xl font-bold text-gray-900 mb-6">$0<span className="text-lg text-gray-500 font-normal">/month</span></div>
                                <ul className="space-y-4 mb-8 text-left">
                                    <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Basic Practice Problems</li>
                                    <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Limited Mock Interviews</li>
                                    <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Community Support</li>
                                </ul>
                                <Button variant="secondary" className="w-full" onClick={() => navigate('/app')}>Get Started</Button>
                            </div>

                            {/* Pro Plan */}
                            <div className="p-8 rounded-2xl border-2 border-primary bg-primary/5 relative">
                                <div className="absolute top-0 right-0 bg-primary text-white px-4 py-1 rounded-bl-lg rounded-tr-lg text-sm font-medium">Popular</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Pro</h3>
                                <p className="text-gray-500 mb-6">For serious career builders</p>
                                <div className="text-4xl font-bold text-gray-900 mb-6">$29<span className="text-lg text-gray-500 font-normal">/month</span></div>
                                <ul className="space-y-4 mb-8 text-left">
                                    <li className="flex items-center gap-2"><span className="text-green-500">✓</span> All Practice Problems</li>
                                    <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Unlimited AI Mock Interviews</li>
                                    <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Priority Support</li>
                                    <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Advanced Analytics</li>
                                </ul>
                                <Button className="w-full bg-primary text-white hover:bg-primary/90" onClick={() => navigate('/app')}>Upgrade to Pro</Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section id="about" className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl mx-auto text-center">
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">About Us</h2>
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                We're on a mission to democratize career preparation. Built by engineers for engineers,
                                our platform combines cutting-edge AI technology with proven learning methodologies
                                to help you land your dream job.
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8">
                                <div>
                                    <div className="text-4xl font-bold text-primary mb-2">10k+</div>
                                    <div className="text-gray-600">Users</div>
                                </div>
                                <div>
                                    <div className="text-4xl font-bold text-primary mb-2">500+</div>
                                    <div className="text-gray-600">Questions</div>
                                </div>
                                <div>
                                    <div className="text-4xl font-bold text-primary mb-2">95%</div>
                                    <div className="text-gray-600">Success Rate</div>
                                </div>
                                <div>
                                    <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                                    <div className="text-gray-600">Support</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="bg-white border-t border-gray-200 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-gray-900">PlacementPrep</span>
                    </div>
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} PlacementPrep. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};
