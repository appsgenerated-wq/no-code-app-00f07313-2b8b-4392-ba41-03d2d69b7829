import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { SparklesIcon, HeartIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const HomeScreen = () => {
  const features = [
    {
      icon: <SparklesIcon className="h-8 w-8 text-blue-600" />,
      title: 'Discover Delicious Recipes',
      description: 'Explore thousands of recipes from around the world, curated for every taste and occasion.'
    },
    {
      icon: <HeartIcon className="h-8 w-8 text-red-500" />,
      title: 'Save Your Favorites',
      description: 'Never lose a recipe again. Save your favorite meals with one click and build your personal cookbook.'
    },
    {
      icon: <UserGroupIcon className="h-8 w-8 text-green-500" />,
      title: 'Share Your Creations',
      description: 'Become part of our community by sharing your own recipes and cooking tips with fellow food lovers.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero 
          title="Find Your Next Favorite Meal"
          subtitle="Welcome to FlavorFiesta, the ultimate destination for food lovers. Discover, create, and share amazing recipes with a vibrant community."
          primaryAction={{ text: 'Explore Recipes', href: '/dashboard' }}
          secondaryAction={{ text: 'Join Now', href: '/register' }}
        />
        
        <section id="features" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Everything you need to be a kitchen hero.</h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">Cook with confidence and creativity.</p>
            </div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100 mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Ready to Start Cooking?</h2>
            <p className="mt-4 text-lg text-gray-600">Join FlavorFiesta today and unlock a world of culinary delights. It's free to get started!</p>
            <div className="mt-8">
              <Button href="/register" size="lg">Create Your Free Account</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomeScreen;
