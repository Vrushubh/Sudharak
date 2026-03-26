import React from 'react'
import Title from './Title'
import {useSelector} from 'react-redux'
import ListingCard from './ListingCard'

const LatestListing = () => {

  const {listings} = useSelector(state => state.listing)
  const {currentAdmin} = useSelector(state => state.admin)

  // Filter reports based on admin's department
  const filteredListings = listings.filter(listing => 
    listing.category.toLowerCase() === currentAdmin.department.toLowerCase()
  )

  return (
    <div className='mt-10'>
      <Title 
        title={`${currentAdmin.department} Reports`} 
        description={`Latest ${currentAdmin.department.toLowerCase()} issues reported by citizens in your community.`}
      />
      <div className='flex flex-col gap-6 px-6'>
        {filteredListings.length > 0 ? (
          filteredListings.slice(0,4).map((listing,index)=>(
            <div key={index} className='mx-auto w-full max-w-3xl rounded-xl'>
              <ListingCard listing={listing}/>
            </div>
          ))
        ) : (
          <div className='text-center py-12'>
            <div className='w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4'>
              <span className='text-2xl'>📋</span>
            </div>
            <h3 className='text-lg font-medium text-gray-900 mb-2'>No {currentAdmin.department} Reports</h3>
            <p className='text-gray-600'>There are currently no reports assigned to your department.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default LatestListing
