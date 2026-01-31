import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="text-9xl mb-4">🐶</div>
      <h1 className="text-4xl font-bold font-display text-brand-heading mb-4">404 - Page Not Found</h1>
      <p className="text-gray-600 mb-8 text-lg">Oops! Looks like this page has gone for a walk.</p>
      <Link to="/">
        <Button className="flex items-center gap-2">
          <Home size={20} /> Go Back Home
        </Button>
      </Link>
    </div>
  );
};

export default NotFound;
