import React from 'react';
import { CheckCircle, Clock, Users, BarChart3, Shield, Zap, LogIn } from 'lucide-react';
import Login from './Login';
import { useNavigate } from 'react-router-dom';
export default function AttendanceHomepage() {
    const navigate = useNavigate();

      const goToLogin = () => {
    navigate('/login');
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">AttendEase</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="cta" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Pricing</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">About</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Contact</a>
            </nav>
            <button onClick={goToLogin} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-all duration-200 hover:shadow-lg">
              Login
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Smart
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    {" "}Attendance{" "}
                  </span>
                  Management
                </h1>
                <p className="text-xl text-gray-600 mt-6 leading-relaxed">
                  Transform your attendance tracking with our intelligent system. Real-time monitoring, 
                  automated reports, and seamless integration for modern organizations.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 hover:shadow-xl hover:scale-105 transform">
                  Get Started Free
                </button>
                <button className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 hover:shadow-lg">
                  Watch Demo
                </button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Free 30-day trial</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span>Secure & compliant</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full opacity-10 transform translate-x-20 -translate-y-20"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Today's Overview</h3>
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      Live
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-xl">
                      <div className="flex items-center space-x-2">
                        <Users className="w-5 h-5 text-blue-600" />
                        <span className="text-sm text-gray-600">Present</span>
                      </div>
                      <div className="text-2xl font-bold text-blue-600 mt-1">342</div>
                    </div>
                    <div className="bg-red-50 p-4 rounded-xl">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-5 h-5 text-red-600" />
                        <span className="text-sm text-gray-600">Absent</span>
                      </div>
                      <div className="text-2xl font-bold text-red-600 mt-1">23</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {['John Smith', 'Sarah Johnson', 'Mike Davis'].map((name, index) => (
                      <div key={name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-green-500' : index === 1 ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                          <span className="text-sm font-medium text-gray-700">{name}</span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {index === 0 ? '9:00 AM' : index === 1 ? '8:45 AM' : '9:15 AM'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything you need to manage attendance
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to streamline your attendance tracking and reporting processes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Real-time Tracking",
                description: "Monitor attendance in real-time with instant notifications and updates"
              },
              {
                icon: BarChart3,
                title: "Advanced Analytics",
                description: "Generate detailed reports and insights with powerful analytics tools"
              },
              {
                icon: Users,
                title: "Team Management",
                description: "Easily manage multiple teams, departments, and employee groups"
              },
              {
                icon: Shield,
                title: "Secure & Compliant",
                description: "Enterprise-grade security with compliance to industry standards"
              },
              {
                icon: Zap,
                title: "Quick Setup",
                description: "Get started in minutes with our intuitive setup process"
              },
              {
                icon: CheckCircle,
                title: "Automated Reports",
                description: "Schedule and automate attendance reports for stakeholders"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl hover:bg-blue-50 transition-all duration-200 hover:shadow-lg group">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id='cta' className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to transform your attendance management?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of organizations already using AttendEase to streamline their processes
          </p>
          <button className="bg-white hover:bg-gray-100 text-blue-600 px-12 py-4 rounded-xl text-lg font-semibold transition-all duration-200 hover:shadow-xl hover:scale-105 transform">
            Get Started Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">AttendEase</span>
              </div>
              <p className="text-gray-400">
                Smart attendance management for modern organizations
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Demo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 AttendEase. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}