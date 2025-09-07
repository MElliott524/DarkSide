import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Palette, Code, Star, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

const Home = () => {
  const features = [
    {
      icon: <Zap className="h-8 w-8 text-red-400" />,
      title: "Lightning Fast",
      description: "Optimized performance with blazing fast load times and smooth animations."
    },
    {
      icon: <Shield className="h-8 w-8 text-red-400" />,
      title: "Secure & Reliable",
      description: "Built with security in mind, ensuring your data and users are protected."
    },
    {
      icon: <Palette className="h-8 w-8 text-red-400" />,
      title: "Dark Aesthetic",
      description: "Stunning dark theme with carefully crafted color schemes and typography."
    },
    {
      icon: <Code className="h-8 w-8 text-red-400" />,
      title: "Clean Code",
      description: "Well-structured, maintainable code following industry best practices."
    }
  ];

  const testimonials = [
    {
      name: "Alex Chen",
      role: "Lead Developer",
      content: "The Dark Side template saved us weeks of development time. The code quality is exceptional!",
      rating: 5
    },
    {
      name: "Sarah Johnson",
      role: "UI/UX Designer", 
      content: "Beautiful dark aesthetics with perfect attention to detail. Our clients love it!",
      rating: 5
    },
    {
      name: "Mike Rodriguez",
      role: "Startup Founder",
      content: "Professional, modern, and exactly what we needed for our tech startup. Highly recommended!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/50 to-red-900/20"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                Welcome to
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
                  The Dark Side
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Embrace the power of dark design with our premium template collection. 
                Sleek, modern, and built for the future.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/contact">
                <Button 
                  size="lg" 
                  className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg"
                className="border-gray-600 text-gray-300 hover:text-white hover:bg-gray-800 px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300"
              >
                View Demo
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Choose 
              <span className="text-red-400"> The Dark Side</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover the features that make our template stand out from the competition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/10">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-gray-700/50 rounded-full w-fit">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-white text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-300 text-center">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              What Our <span className="text-red-400">Users Say</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Join thousands of satisfied developers and designers who chose The Dark Side
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-red-400 fill-current" />
                    ))}
                  </div>
                  <CardTitle className="text-white text-lg">{testimonial.name}</CardTitle>
                  <CardDescription className="text-red-400">{testimonial.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 italic">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-red-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Join <span className="text-red-400">The Dark Side</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Transform your project with our premium dark template. Get started today and experience the power of professional design.
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-red-600 hover:bg-red-500 text-white px-12 py-4 text-xl font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
            >
              Contact Us Now
              <ArrowRight className="ml-2 h-6 w-6" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="p-2 bg-red-600 rounded-lg">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">The Dark Side</span>
          </div>
          <p className="text-gray-400">
            © 2024 The Dark Side Template. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;