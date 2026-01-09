import React, { useState } from 'react';
import { Search, Filter, Calendar, MapPin, Users, ChevronDown } from 'lucide-react';
import EventCard from '../components/user/EventCard';

const Events = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const categories = [
    { name: 'All Categories', value: 'all' },
    { name: 'Technology', value: 'technology' },
    { name: 'Business', value: 'business' },
    { name: 'Health & Wellness', value: 'health' },
    { name: 'Arts & Culture', value: 'arts' },
    { name: 'Education', value: 'education' },
    { name: 'Sports', value: 'sports' },
    { name: 'Networking', value: 'networking' },
    { name: 'Entertainment', value: 'entertainment' }
  ];

  const dateFilters = [
    { name: 'Any Date', value: 'all' },
    { name: 'Today', value: 'today' },
    { name: 'Tomorrow', value: 'tomorrow' },
    { name: 'This Week', value: 'week' },
    { name: 'This Month', value: 'month' },
    { name: 'Next 3 Months', value: 'quarter' }
  ];

  const locationFilters = [
    { name: 'All Locations', value: 'all' },
    { name: 'Online', value: 'online' },
    { name: 'San Francisco', value: 'sf' },
    { name: 'New York', value: 'ny' },
    { name: 'Austin', value: 'austin' },
    { name: 'Chicago', value: 'chicago' }
  ];

  // Mock events data
  const events = [
    {
      id: 1,
      title: 'Tech Conference 2024',
      description: 'Annual technology conference featuring industry leaders and cutting-edge innovations.',
      date: '2024-12-15T09:00:00',
      location: 'Convention Center, San Francisco',
      category: 'Technology',
      status: 'upcoming',
      currentParticipants: 150,
      maxParticipants: 200,
      registrationDeadline: '2024-12-10T23:59:59',
      organizer: 'Tech Events Inc.',
      contactEmail: 'info@techevents.com',
      requirements: 'None',
      whatToBring: 'Laptop, notebook'
    },
    {
      id: 2,
      title: 'Startup Pitch Competition',
      description: 'Watch innovative startups pitch to top investors for funding opportunities.',
      date: '2024-11-30T14:00:00',
      location: 'Innovation Hub, Austin',
      category: 'Business',
      status: 'upcoming',
      currentParticipants: 75,
      maxParticipants: 150,
      registrationDeadline: '2024-11-25T23:59:59',
      organizer: 'Startup Network',
      contactEmail: 'events@startupnetwork.com',
      requirements: 'Business background preferred',
      whatToBring: 'Business cards'
    },
    {
      id: 3,
      title: 'Yoga & Meditation Retreat',
      description: 'Weekend retreat focusing on mindfulness, yoga, and holistic wellness.',
      date: '2025-01-20T08:00:00',
      location: 'Mountain Resort, Colorado',
      category: 'Health',
      status: 'upcoming',
      currentParticipants: 40,
      maxParticipants: 50,
      registrationDeadline: '2025-01-10T23:59:59',
      organizer: 'Wellness Collective',
      contactEmail: 'retreats@wellnesscollective.com',
      requirements: 'Yoga mat',
      whatToBring: 'Comfortable clothing, water bottle'
    },
    {
      id: 4,
      title: 'Web Development Workshop',
      description: 'Hands-on workshop on modern web development practices and frameworks.',
      date: '2024-11-20T14:00:00',
      location: 'Online',
      category: 'Technology',
      status: 'upcoming',
      currentParticipants: 45,
      maxParticipants: 50,
      registrationDeadline: '2024-11-18T23:59:59',
      organizer: 'Code Academy',
      contactEmail: 'workshops@codeacademy.com',
      requirements: 'Basic programming knowledge',
      whatToBring: 'Laptop with development environment'
    },
    {
      id: 5,
      title: 'Digital Marketing Summit',
      description: 'Learn the latest digital marketing strategies and trends.',
      date: '2024-12-01T10:00:00',
      location: 'Online',
      category: 'Business',
      status: 'upcoming',
      currentParticipants: 120,
      maxParticipants: 300,
      registrationDeadline: '2024-11-30T23:59:59',
      organizer: 'Marketing Pros',
      contactEmail: 'summit@marketingpros.com',
      requirements: 'None',
      whatToBring: 'Notebook'
    },
    {
      id: 6,
      title: 'Art Exhibition Opening',
      description: 'Contemporary art exhibition featuring local and international artists.',
      date: '2024-11-25T18:00:00',
      location: 'City Art Gallery, New York',
      category: 'Arts',
      status: 'upcoming',
      currentParticipants: 85,
      maxParticipants: 200,
      registrationDeadline: '2024-11-24T23:59:59',
      organizer: 'Art Society',
      contactEmail: 'exhibitions@artsociety.com',
      requirements: 'None',
      whatToBring: 'Nothing required'
    },
    {
      id: 7,
      title: 'AI & Machine Learning Conference',
      description: 'Deep dive into artificial intelligence and machine learning advancements.',
      date: '2024-12-10T09:00:00',
      location: 'Tech Hub, San Francisco',
      category: 'Technology',
      status: 'upcoming',
      currentParticipants: 180,
      maxParticipants: 250,
      registrationDeadline: '2024-12-05T23:59:59',
      organizer: 'AI Research Group',
      contactEmail: 'conference@airesearch.com',
      requirements: 'Technical background recommended',
      whatToBring: 'Laptop'
    },
    {
      id: 8,
      title: 'Networking Mixer for Entrepreneurs',
      description: 'Connect with fellow entrepreneurs, investors, and industry professionals.',
      date: '2024-11-28T19:00:00',
      location: 'Downtown Club, Chicago',
      category: 'Networking',
      status: 'upcoming',
      currentParticipants: 95,
      maxParticipants: 150,
      registrationDeadline: '2024-11-27T23:59:59',
      organizer: 'Entrepreneur Network',
      contactEmail: 'mixer@entrepreneurnetwork.com',
      requirements: 'Business professional',
      whatToBring: 'Business cards'
    }
  ];

  const filteredEvents = events.filter(event => {
    // Search filter
    const matchesSearch = searchQuery === '' || 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category filter
    const matchesCategory = selectedCategory === 'all' || 
      event.category.toLowerCase() === selectedCategory.toLowerCase();
    
    // Date filter (simplified)
    const matchesDate = dateFilter === 'all'; // In real app, implement date logic
    
    // Location filter
    const matchesLocation = locationFilter === 'all' ||
      (locationFilter === 'online' && event.location.toLowerCase() === 'online') ||
      (locationFilter !== 'online' && event.location.toLowerCase().includes(locationFilter));
    
    return matchesSearch && matchesCategory && matchesDate && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Discover Amazing Events</h1>
          <p className="text-xl opacity-90 mb-8 max-w-3xl">
            Browse through hundreds of events, workshops, and conferences. Find the perfect event for you.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-3xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
              <input
                type="text"
                placeholder="Search events by name, category, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Controls */}
        <div className="bg-white rounded-xl shadow border p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
            {/* Results Count */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredEvents.length} Events Found
              </h2>
              <p className="text-gray-600">Browse through our curated collection</p>
            </div>

            {/* View Controls */}
            <div className="flex items-center space-x-4">
              {/* View Mode */}
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-4 py-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                >
                  Grid
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                >
                  List
                </button>
              </div>

              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Filter className="h-5 w-5" />
                <span>Filters</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="h-4 w-4 inline mr-2" />
                    Date
                  </label>
                  <select
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {dateFilters.map(filter => (
                      <option key={filter.value} value={filter.value}>
                        {filter.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Location Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="h-4 w-4 inline mr-2" />
                    Location
                  </label>
                  <select
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {locationFilters.map(filter => (
                      <option key={filter.value} value={filter.value}>
                        {filter.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Filter Actions */}
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setDateFilter('all');
                    setLocationFilter('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-gray-700 hover:text-gray-900"
                >
                  Clear all
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Events Grid/List */}
        {filteredEvents.length > 0 ? (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' 
            : 'space-y-6'
          }>
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-8">
              Try adjusting your search or filters to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setDateFilter('all');
                setLocationFilter('all');
                setSearchQuery('');
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {filteredEvents.length > 0 && (
          <div className="mt-12 flex justify-center">
            <nav className="flex items-center space-x-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50">
                Previous
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">1</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
              <span className="px-4 py-2">...</span>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">10</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                Next
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;