import React, { useState, useContext } from 'react';
import { Calendar, MapPin, Users, Clock, Heart, Share2 } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import { AuthContext } from '../../context/AuthContext';

const EventCard = ({ event }) => {
  const { user } = useContext(AuthContext);
  const [isLiked, setIsLiked] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const handleRegister = () => {
    if (!user) {
      toast.error('Please login to register for events');
      return;
    }

    setIsRegistered(true);
    toast.success(`Successfully registered for ${event.title}!`);
  };

  const handleLike = () => {
    if (!user) {
      toast.error('Please login to like events');
      return;
    }
    setIsLiked(!isLiked);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Event link copied to clipboard!');
  };

  const eventDate = format(new Date(event.date), 'EEE, MMM dd, yyyy');
  const eventTime = format(new Date(event.date), 'hh:mm a');

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Event Image */}
      <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative">
        <div className="absolute top-4 right-4 flex space-x-2">
          <button
            onClick={handleLike}
            className={`p-2 rounded-full ${isLiked ? 'bg-red-500' : 'bg-white bg-opacity-90'} hover:bg-opacity-100`}
          >
            <Heart className={`h-5 w-5 ${isLiked ? 'text-white' : 'text-red-500'}`} fill={isLiked ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-full bg-white bg-opacity-90 hover:bg-opacity-100"
          >
            <Share2 className="h-5 w-5 text-blue-600" />
          </button>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(event.status)}`}>
            {event.status}
          </span>
        </div>
      </div>

      {/* Event Content */}
      <div className="p-6">
        <div className="mb-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
            <span className="text-sm font-semibold px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
              {event.category}
            </span>
          </div>
          <p className="text-gray-600 line-clamp-2">{event.description}</p>
        </div>

        {/* Event Details */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center text-gray-600">
            <Calendar className="h-5 w-5 mr-3 text-blue-500" />
            <div>
              <p className="font-medium">{eventDate}</p>
              <p className="text-sm">{eventTime}</p>
            </div>
          </div>
          <div className="flex items-center text-gray-600">
            <MapPin className="h-5 w-5 mr-3 text-green-500" />
            <span>{event.location || 'Online Event'}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Users className="h-5 w-5 mr-3 text-purple-500" />
            <div className="flex items-center space-x-2">
              <span>{event.currentParticipants || 0} registered</span>
              {event.maxParticipants && (
                <>
                  <span className="text-gray-400">•</span>
                  <span>{event.maxParticipants - (event.currentParticipants || 0)} spots left</span>
                </>
              )}
            </div>
          </div>
          {event.registrationDeadline && (
            <div className="flex items-center text-gray-600">
              <Clock className="h-5 w-5 mr-3 text-yellow-500" />
              <span>Register by {format(new Date(event.registrationDeadline), 'MMM dd')}</span>
            </div>
          )}
        </div>

        {/* Progress Bar for Registration */}
        {event.maxParticipants && (
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Registration Progress</span>
              <span>{Math.round(((event.currentParticipants || 0) / event.maxParticipants) * 100)}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-500 rounded-full"
                style={{ width: `${((event.currentParticipants || 0) / event.maxParticipants) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            {showDetails ? 'Show Less' : 'View Details'}
          </button>
          <button
            onClick={handleRegister}
            disabled={isRegistered || 
              (event.maxParticipants && event.currentParticipants >= event.maxParticipants)}
            className={`flex-1 px-4 py-2 rounded-lg font-medium ${
              isRegistered
                ? 'bg-green-100 text-green-800 cursor-default'
                : (event.maxParticipants && event.currentParticipants >= event.maxParticipants)
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isRegistered ? 'Registered ✓' : 
              (event.maxParticipants && event.currentParticipants >= event.maxParticipants)
                ? 'Event Full'
                : 'Register Now'}
          </button>
        </div>

        {/* Additional Details */}
        {showDetails && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3">Additional Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Organizer</p>
                <p className="font-medium">{event.organizer || 'EventHub Team'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Contact Email</p>
                <p className="font-medium">{event.contactEmail || 'events@eventhub.com'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Requirements</p>
                <p className="font-medium">{event.requirements || 'None'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">What to Bring</p>
                <p className="font-medium">{event.whatToBring || 'Just yourself!'}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const getStatusColor = (status) => {
  switch (status) {
    case 'upcoming':
      return 'bg-blue-100 text-blue-800';
    case 'ongoing':
      return 'bg-green-100 text-green-800';
    case 'completed':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default EventCard;