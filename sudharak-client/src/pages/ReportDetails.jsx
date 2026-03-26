import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { BadgeCheck, MapPin, User, AlertTriangle, Clock, CheckCircle, Calendar, Building, Phone, Mail, ArrowLeft, Image, Video } from 'lucide-react'

const ReportDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { listings } = useSelector(state => state.listing)
  
  const report = listings.find(listing => listing.id === parseInt(id))
  
  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Report Not Found</h2>
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending':
        return <Clock className="size-5 text-yellow-500"/>
      case 'in_progress':
        return <AlertTriangle className="size-5 text-blue-500"/>
      case 'resolved':
        return <CheckCircle className="size-5 text-green-500"/>
      default:
        return <Clock className="size-5 text-gray-500"/>
    }
  }

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high':
        return 'bg-red-100 text-red-600'
      case 'medium':
        return 'bg-yellow-100 text-yellow-600'
      case 'low':
        return 'bg-green-100 text-green-600'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Demo images for different report types
  const getDemoImages = (category, reportId) => {
    const imageSeeds = {
      'Infrastructure': ['street-light', 'road-repair', 'water-leak', 'bridge'],
      'Sanitation': ['garbage', 'cleaning', 'waste-management', 'dumping'],
      'Traffic': ['traffic-jam', 'parking', 'road-block', 'accident'],
      'Public Safety': ['police', 'safety', 'emergency', 'security']
    }
    
    const seeds = imageSeeds[category] || ['general']
    return seeds.map((seed, index) => ({
      id: `${reportId}-${index + 1}`,
      url: `https://picsum.photos/seed/${seed}-${reportId}-${index}/800/600.jpg`,
      type: index === 0 ? 'video' : 'image',
      title: `${category} ${seed} evidence ${index + 1}`
    }))
  }

  const demoMedia = getDemoImages(report.category, report.id)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </button>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(report.priority)}`}>
                {report.priority} priority
              </span>
              <div className="flex items-center gap-2">
                {getStatusIcon(report.status)}
                <span className="text-sm font-medium capitalize">
                  {report.status.replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Report Title and Basic Info */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{report.report_title}</h1>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="capitalize bg-gray-100 px-3 py-1 rounded-full">
                      {report.category}
                    </span>
                    {report.verified && (
                      <div className="flex items-center gap-1">
                        <BadgeCheck className="w-4 h-4 text-green-500" />
                        <span>Verified</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed">{report.description}</p>
            </div>

            {/* Media Gallery */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Evidence Media</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {demoMedia.map((media, index) => (
                  <div key={media.id} className="relative group">
                    {media.type === 'video' ? (
                      <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden">
                        <img 
                          src={media.url} 
                          alt={media.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40">
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                            <Video className="w-6 h-6 text-gray-800" />
                          </div>
                        </div>
                        <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                          VIDEO
                        </span>
                      </div>
                    ) : (
                      <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden">
                        <img 
                          src={media.url} 
                          alt={media.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                          IMAGE {index + 1}
                        </span>
                      </div>
                    )}
                    <p className="mt-2 text-sm text-gray-600">{media.title}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Timeline</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Report Created</p>
                    <p className="text-sm text-gray-600">{formatDate(report.created_at)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                    <Building className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Assigned to {report.assigned_to}</p>
                    <p className="text-sm text-gray-600">Report assigned to responsible department</p>
                  </div>
                </div>
                {report.updated_at !== report.created_at && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Last Updated</p>
                      <p className="text-sm text-gray-600">{formatDate(report.updated_at)}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar Info */}
          <div className="space-y-6">
            {/* Location Info */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Location Details</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Address</p>
                    <p className="text-sm text-gray-600">{report.location.address}</p>
                    <p className="text-sm text-gray-600">{report.location.city}, {report.location.state}</p>
                    <p className="text-sm text-gray-600">{report.location.country}</p>
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <p className="text-sm font-medium text-gray-900 mb-2">Coordinates</p>
                  <div className="bg-gray-50 p-3 rounded text-sm">
                    <p>Latitude: {report.location.coordinates.lat}</p>
                    <p>Longitude: {report.location.coordinates.lng}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reporter Info */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Reporter Information</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-400 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Username</p>
                    <p className="text-sm text-gray-600">@{report.reported_by.username}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <BadgeCheck className="w-5 h-5 text-gray-400 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">User ID</p>
                    <p className="text-sm text-gray-600">#{report.reported_by.user_id}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions</h2>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                  Update Status
                </button>
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                  Mark as Resolved
                </button>
                <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition">
                  Contact Reporter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReportDetails
