import React, { useState, useEffect } from 'react';
import { Calendar, Users, TrendingUp, DollarSign, Plus, Filter } from 'lucide-react';
import { Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import EventForm from './EventForm';
import EventList from './EventList';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const OrganizerDashboard = () => {
  const [showEventForm, setShowEventForm] = useState(false);
  const [stats, setStats] = useState({
    totalEvents: 12,
    totalParticipants: 345,
    upcomingEvents: 8,
    revenue: 12500
  });

  const [events, setEvents] = useState([
    { id: 1, title: 'Tech Conference 2024', date: '2024-12-15', participants: 150, status: 'upcoming' },
    { id: 2, title: 'Web Dev Workshop', date: '2024-11-20', participants: 45, status: 'upcoming' },
    { id: 3, title: 'AI Summit', date: '2024-10-05', participants: 200, status: 'completed' },
    { id: 4, title: 'Startup Pitch Day', date: '2024-09-30', participants: 85, status: 'completed' }
  ]);

  // Mock data for charts
  const registrationData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Registrations',
        data: [65, 78, 90, 81, 86, 95],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
      }
    ]
  };

  const categoryData = {
    labels: ['Technology', 'Business', 'Health', 'Arts', 'Other'],
    datasets: [
      {
        data: [35, 25, 15, 15, 10],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(156, 163, 175, 0.8)'
        ]
      }
    ]
  };

  const handleEventCreated = (newEvent) => {
    setEvents(prev => [newEvent, ...prev]);
    setStats(prev => ({
      ...prev,
      totalEvents: prev.totalEvents + 1,
      upcomingEvents: prev.upcomingEvents + 1
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Organizer Dashboard</h1>
              <p className="text-gray-600 mt-2">Manage your events and track performance</p>
            </div>
            <button
              onClick={() => setShowEventForm(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="h-5 w-5" />
              <span>Create Event</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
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
                <p className="text-gray-500 text-sm">Total Participants</p>
                <p className="text-3xl font-bold mt-2">{stats.totalParticipants}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <Users className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Upcoming Events</p>
                <p className="text-3xl font-bold mt-2">{stats.upcomingEvents}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <TrendingUp className="h-8 w-8 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Revenue</p>
                <p className="text-3xl font-bold mt-2">${stats.revenue.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-xl shadow border">
            <h3 className="text-lg font-semibold mb-4">Registration Trend</h3>
            <Line 
              data={registrationData} 
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top',
                  }
                }
              }}
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow border">
            <h3 className="text-lg font-semibold mb-4">Event Categories</h3>
            <div className="h-64">
              <Pie 
                data={categoryData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false
                }}
              />
            </div>
          </div>
        </div>

        {/* Recent Events */}
        <div className="bg-white rounded-xl shadow border">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Recent Events</h3>
              <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </button>
            </div>
          </div>
          <EventList events={events} />
        </div>
      </div>

      {/* Event Form Modal */}
      {showEventForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <EventForm 
            onClose={() => setShowEventForm(false)}
            onEventCreated={handleEventCreated}
          />
        </div>
      )}
    </div>
  );
};

export default OrganizerDashboard;