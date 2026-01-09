import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Users, Star, ArrowRight, Play, CheckCircle } from 'lucide-react';
import EventCard from '../components/user/EventCard';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { name: 'All', value: 'all' },
    { name: 'Technology', value: 'technology' },
    { name: 'Business', value: 'business' },
    { name: 'Health & Wellness', value: 'health' },
    { name: 'Arts & Culture', value: 'arts' },
    { name: 'Education', value: 'education' },
    { name: 'Sports', value: 'sports' }
  ];

  const featuredEvents = [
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
      featured: true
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
      featured: true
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
      featured: true
    }
  ];

  const upcomingEvents = [
    {
      id: 4,
      title: 'Web Development Workshop',
      description: 'Hands-on workshop on modern web development practices and frameworks.',
      date: '2024-11-20T14:00:00',
      location: 'Online',
      category: 'Technology',
      status: 'upcoming',
      currentParticipants: 45,
      maxParticipants: 50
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
      maxParticipants: 300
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
      maxParticipants: 200
    }
  ];

  const stats = [
    { value: '1,000+', label: 'Events Hosted' },
    { value: '50,000+', label: 'Participants' },
    { value: '200+', label: 'Organizers' },
    { value: '98%', label: 'Satisfaction Rate' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Discover Amazing Events
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Join thousands of events, workshops, and conferences happening near you
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-12">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search for events, categories, or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
                  Search
                </button>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <div className="flex items-center">
                <Users className="h-6 w-6 mr-2" />
                <span>Live Events</span>
              </div>
              <div className="flex items-center">
                <Play className="h-6 w-6 mr-2" />
                <span>Virtual Events</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-6 w-6 mr-2" />
                <span>Flexible Scheduling</span>
              </div>
            </div>

            <div className="space-x-4">
              <Link
                to="/events"
                className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100"
              >
                Browse Events
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600"
              >
                Join Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find events that match your interests across various categories
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-6 py-3 rounded-full font-medium transition-colors ${
                  selectedCategory === category.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Events</h2>
              <p className="text-gray-600">Handpicked events you don't want to miss</p>
            </div>
            <Link
              to="/events"
              className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              View all events
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {featuredEvents.map(event => (
              <div key={event.id} className="relative">
                {event.featured && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-yellow-500 text-white text-sm font-semibold rounded-full flex items-center">
                      <Star className="h-4 w-4 mr-1" fill="white" />
                      Featured
                    </span>
                  </div>
                )}
                <EventCard event={event} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Join Our Growing Community</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Thousands of people have already discovered amazing events through our platform
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover events happening soon that you might be interested in
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {upcomingEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/events"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700"
            >
              Explore More Events
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Host Your Own Event?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of organizers who trust us to manage their events
          </p>
          <div className="space-y-4 max-w-md mx-auto">
            <div className="flex items-center text-left">
              <CheckCircle className="h-6 w-6 mr-3 text-green-300" />
              <span>Easy event creation and management</span>
            </div>
            <div className="flex items-center text-left">
              <CheckCircle className="h-6 w-6 mr-3 text-green-300" />
              <span>Real-time registration tracking</span>
            </div>
            <div className="flex items-center text-left">
              <CheckCircle className="h-6 w-6 mr-3 text-green-300" />
              <span>Professional event pages</span>
            </div>
          </div>
          <div className="mt-12 space-x-4">
            <Link
              to="/register?type=organizer"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100"
            >
              Become an Organizer
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;