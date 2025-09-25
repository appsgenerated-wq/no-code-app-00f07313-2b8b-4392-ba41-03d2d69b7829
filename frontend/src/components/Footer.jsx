import React from 'react';
import { Link } from 'react-router-dom';
import { CubeTransparentIcon } from '@heroicons/react/24/outline';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-4">
                <CubeTransparentIcon className="h-8 w-8 text-blue-500"/>
                <span className="text-2xl font-bold">FlavorFiesta</span>
            </div>
            <p className="text-gray-400 max-w-sm">The ultimate destination for food lovers to discover, create, and share amazing recipes.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-gray-400 hover:text-white">Features</a></li>
              <li><Link to="/dashboard" className="text-gray-400 hover:text-white">Recipes</Link></li>
              <li><Link to="/register" className="text-gray-400 hover:text-white">Sign Up</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">&copy; 2024 FlavorFiesta. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
