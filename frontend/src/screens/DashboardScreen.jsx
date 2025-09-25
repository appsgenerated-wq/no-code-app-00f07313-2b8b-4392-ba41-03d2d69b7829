import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/apiService';
import Button from '../components/Button';
import Card from '../components/Card';
import { PlusIcon } from '@heroicons/react/24/solid';

const DashboardScreen = () => {
  const { user, logout } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        const data = await apiService.get('/recipes');
        setRecipes(data.data || []);
      } catch (err) {
        setError('Failed to fetch recipes.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
          <div>
            <Link to="/create-recipe">
              <Button size="sm" className="mr-4">
                <PlusIcon className="h-5 w-5 mr-2" />
                New Recipe
              </Button>
            </Link>
            <Button onClick={logout} variant="secondary" size="sm">Logout</Button>
          </div>
        </div>
      </header>
      <main className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Recipe Collection</h2>
          {loading && <p>Loading recipes...</p>}
          {error && <p className="text-red-500">{error}</p>}
          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {recipes.length > 0 ? (
                recipes.map(recipe => (
                  <Card key={recipe.id}>
                    <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-48 object-cover rounded-t-lg" />
                    <div className="p-4">
                      <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">{recipe.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{recipe.description}</p>
                      <div className="flex justify-between items-center text-sm text-gray-500">
                        <span>{recipe.prepTime} mins</span>
                        <Link to={`/recipe/${recipe.id}`} className="text-blue-600 hover:text-blue-800 font-medium">View Recipe</Link>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <p>No recipes found. Why not create one?</p>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DashboardScreen;
