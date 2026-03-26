import React from 'react'
import { BadgeCheck, MapPin, User, AlertTriangle, Clock, CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const ListingCard = ({listing}) => {

    const navigate = useNavigate()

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
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        })
    }

  return (
    <div className='relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition'>

        <div className='p-5 pt-8'>
            <div className='flex items-start gap-3 mb-3'>
                <div className='flex flex-col flex-1'>
                    <h2 className='text-lg font-semibold text-gray-900'>{listing.report_title}</h2>
                    <p className='text-sm text-gray-600 capitalize'>{listing.category}</p>
                </div>
                <div className='flex items-center gap-2'>
                    {getStatusIcon(listing.status)}
                    {listing.verified && <BadgeCheck className='text-green-500 w-5 h-5'/>}
                </div>
            </div>

            <div className='flex flex-wrap gap-2 mb-4'>
                <span className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${getPriorityColor(listing.priority)}`}>
                    {listing.priority} priority
                </span>
                <span className='text-xs font-medium bg-gray-100 text-gray-600 px-3 py-1 rounded-full capitalize'>
                    {listing.status.replace('_', ' ')}
                </span>
            </div>

            <div className='flex items-center text-sm text-gray-600 mb-3'>
                <MapPin className='size-4 mr-2 text-gray-400'/>
                <span>{listing.location.address}, {listing.location.city}</span>
            </div>

            <div className='flex items-center text-sm text-gray-600 mb-3'>
                <User className='size-4 mr-2 text-gray-400'/>
                <span>Reported by @{listing.reported_by.username}</span>
            </div>

            <p className='text-sm text-gray-600 mb-4 line-clamp-2'>{listing.description}</p>

            {listing.media && listing.media.length > 0 && (
                <div className='flex items-center gap-2 mb-4 text-sm text-gray-500'>
                    <span>{listing.media.length} media file(s) attached</span>
                </div>
            )}

            <hr className='my-4 border-gray-200'/>

            <div className='flex items-center justify-between'>
                <div className='text-xs text-gray-500'>
                    {formatDate(listing.created_at)}
                </div>
                <button onClick={()=>{navigate(`/listing/${listing.id}`); scrollTo(0,0)}} className='px-6 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition'>
                    View Details
                </button>
            </div>
        </div>
    </div>
  )
}

export default ListingCard
