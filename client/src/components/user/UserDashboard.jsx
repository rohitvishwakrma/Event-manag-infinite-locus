import React, { useState, useContext } from 'react';
import { Calendar, Clock, MapPin, Users, CheckCircle, Clock as ClockIcon } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import EventCard from './EventCard';

const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('upcoming');

  // Mock data for user events
  const upcomingEvents = [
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
      registrationDeadline: '2024-12-10T23:59:59'
    },
    {
      id: 2,
      title: 'Web Development Workshop',
      description: 'Hands-on workshop on modern web development practices and frameworks.',
      date: '2024-11-20T14:00:00',
      location: 'Online',
      category: 'Technology',
      status: 'upcoming',
      currentParticipants: 45,
      maxParticipants: 50,
      registrationDeadline: '2024-11-18T23:59:59'
    }
  ];

  const pastEvents = [
    {
      id: 3,
      title: 'AI Summit 2024',
      description: 'Exploring the latest developments in artificial intelligence and machine learning.',
      date: '2024-10-05T10:00:00',
      location: 'Tech Hub, New York',
      category: 'Technology',
      status: 'completed',
      currentParticipants: 200,
      maxParticipants: 200
    },
    {
      id: 4,
      title: 'Startup Networking Night',
      description: 'Connect with fellow entrepreneurs and investors in the startup ecosystem.',
      date: '2024-09-30T18:00:00',
      location: 'Innovation Center, Austin',
      category: 'Business',
      status: 'completed',
      currentParticipants: 85,
      maxParticipants: 100
    }
  ];

  const stats = {
    totalEvents: 8,
    upcomingEvents: 2,
    completedEvents: 6,
    certificates: 3
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.username}!</h1>
              <p className="text-gray-600 mt-2">Here's your event dashboard</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-blue-600">
                  {user?.username?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-medium">{user?.username}</p>
                <p className="text-sm text-gray-500">{user?.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Events</p>
                <p className="text-3xl font-bold mt-2">{stats.totalEvents}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Upcoming Events</p>
                <p className="text-3xl font-bold mt-2">{stats.upcomingEvents}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <ClockIcon className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Completed Events</p>
                <p className="text-3xl font-bold mt-2">{stats.completedEvents}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <CheckCircle className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Certificates</p>
                <p className="text-3xl font-bold mt-2">{stats.certificates}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Users className="h-8 w-8 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow border mb-8">
          <div className="border-b">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'upcoming'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Upcoming Events ({upcomingEvents.length})
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'past'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Past Events ({pastEvents.length})
              </button>
              <button
                onClick={() => setActiveTab('calendar')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'calendar'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Calendar View
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'upcoming' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Your Upcoming Events</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {upcomingEvents.map(event => (
                    <div key={event.id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-bold text-gray-900">{event.title}</h4>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                          {event.category}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4">{event.description}</p>
                      
                      <div className="space-y-2 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          {new Date(event.date).toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-2" />
                          {new Date(event.date).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          {event.location}
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1 text-gray-400" />
                            <span className="text-sm text-gray-600">
                              {event.currentParticipants} / {event.maxParticipants} registered
                            </span>
                          </div>
                          <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'past' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Your Past Events</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {pastEvents.map(event => (
                        <tr key={event.id}>
                          <td className="px-4 py-4">
                            <div>
                              <p className="font-medium text-gray-900">{event.title}</p>
                              <p className="text-sm text-gray-500">{event.category}</p>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            {new Date(event.date).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-4">
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                              Completed
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                              Download Certificate
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'calendar' && (
              <div className="text-center py-12">
                <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Calendar View</h3>
                <p className="text-gray-500">Coming soon! View your events in calendar format.</p>
              </div>
            )}
          </div>
        </div>

        {/* Recommended Events */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recommended Events</h2>
            <a href="/events" className="text-blue-600 hover:text-blue-700 font-medium">
              View All Events →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <EventCard event={upcomingEvents[0]} />
            <EventCard event={upcomingEvents[1]} />
            <EventCard event={{
              id: 5,
              title: 'Digital Marketing Summit',
              description: 'Learn the latest digital marketing strategies and trends.',
              date: '2024-12-01T10:00:00',
              location: 'Online',
              category: 'Business',
              status: 'upcoming',
              currentParticipants: 120,
              maxParticipants: 300
            }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;