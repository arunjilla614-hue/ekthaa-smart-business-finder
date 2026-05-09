import { useState, useMemo, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import CategoryFilter from '../components/CategoryFilter';
import SortBar from '../components/SortBar';
import BusinessCard from '../components/BusinessCard';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';
import Footer from '../components/Footer';
import { businesses } from '../data/mockData';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('nearest');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [selectedCategory, sortBy]);

  // Filter and sort businesses
  const filteredBusinesses = useMemo(() => {
    let result = [...businesses];

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(b => b.category === selectedCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(b =>
        b.name.toLowerCase().includes(query) ||
        b.category.toLowerCase().includes(query) ||
        b.address.toLowerCase().includes(query) ||
        b.description.toLowerCase().includes(query) ||
        b.products.some(p => p.name.toLowerCase().includes(query))
      );
    }

    // Sort
    switch (sortBy) {
      case 'nearest':
        result.sort((a, b) => a.distance - b.distance);
        break;
      case 'highest_rated':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'most_popular':
        result.sort((a, b) => b.popularity - a.popularity);
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('nearest');
  };

  return (
    <main className="min-h-screen relative">
      {/* Floating particles */}
      <div className="particles-bg">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${8 + Math.random() * 12}s`,
              animationDelay: `${Math.random() * 5}s`,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
              background: i % 3 === 0
                ? 'rgba(99, 102, 241, 0.25)'
                : i % 3 === 1
                  ? 'rgba(236, 72, 153, 0.2)'
                  : 'rgba(245, 158, 11, 0.2)',
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        <HeroSection searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <CategoryFilter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
        <SortBar sortBy={sortBy} setSortBy={setSortBy} resultCount={filteredBusinesses.length} />

        {/* Business Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : filteredBusinesses.length === 0 ? (
            <EmptyState searchQuery={searchQuery} onReset={handleReset} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredBusinesses.map((business, index) => (
                <BusinessCard key={business.id} business={business} index={index} />
              ))}
            </div>
          )}
        </div>

        <Footer />
      </div>
    </main>
  );
}
