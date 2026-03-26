import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  listings: [
    {
      id: 1,
      report_title: "Street Light Not Working",
      category: "Infrastructure",
      description: "Street light near my area has not been working for 3 days",
      location: {
        address: "MG Road, Pune",
        city: "Pune",
        state: "Maharashtra",
        country: "India",
        coordinates: {
          lat: 18.5204,
          lng: 73.8567
        }
      },
      reported_by: {
        user_id: 101,
        username: "vrushubh_01",
        contact: "optional"
      },
      media: ["image1.jpg", "video1.mp4"],
      priority: "medium",
      status: "pending",
      assigned_to: "Municipal Corporation",
      created_at: "2026-03-25T10:30:00Z",
      updated_at: "2026-03-25T10:30:00Z",
      verified: false
    },
    {
      id: 2,
      report_title: "Garbage Collection Issue",
      category: "Sanitation",
      description: "Garbage has not been collected for over a week in our locality",
      location: {
        address: "Koregaon Park, Pune",
        city: "Pune",
        state: "Maharashtra",
        country: "India",
        coordinates: {
          lat: 18.5333,
          lng: 73.8567
        }
      },
      reported_by: {
        user_id: 102,
        username: "citizen_raj",
        contact: "optional"
      },
      media: ["image2.jpg"],
      priority: "high",
      status: "in_progress",
      assigned_to: "Pune Municipal Corporation",
      created_at: "2026-03-24T14:20:00Z",
      updated_at: "2026-03-25T09:15:00Z",
      verified: true
    },
    {
      id: 3,
      report_title: "Water Leakage from Main Pipe",
      category: "Infrastructure",
      description: "Continuous water leakage from main pipeline causing water wastage",
      location: {
        address: "Shivaji Nagar, Pune",
        city: "Pune",
        state: "Maharashtra",
        country: "India",
        coordinates: {
          lat: 18.5294,
          lng: 73.8495
        }
      },
      reported_by: {
        user_id: 103,
        username: "water_concern",
        contact: "optional"
      },
      media: ["video2.mp4", "image3.jpg"],
      priority: "high",
      status: "pending",
      assigned_to: "Water Department",
      created_at: "2026-03-25T08:45:00Z",
      updated_at: "2026-03-25T08:45:00Z",
      verified: false
    },
    {
      id: 4,
      report_title: "Illegal Parking Blocking Road",
      category: "Traffic",
      description: "Vehicles parked illegally causing traffic congestion during peak hours",
      location: {
        address: "FC Road, Pune",
        city: "Pune",
        state: "Maharashtra",
        country: "India",
        coordinates: {
          lat: 18.5314,
          lng: 73.8446
        }
      },
      reported_by: {
        user_id: 104,
        username: "traffic_watcher",
        contact: "optional"
      },
      media: ["image4.jpg"],
      priority: "medium",
      status: "resolved",
      assigned_to: "Traffic Police",
      created_at: "2026-03-23T16:30:00Z",
      updated_at: "2026-03-24T11:20:00Z",
      verified: true
    },
    {
      id: 5,
      report_title: "Stray Dogs Menace",
      category: "Public Safety",
      description: "Group of aggressive stray dogs creating safety concerns for residents",
      location: {
        address: "Kalyani Nagar, Pune",
        city: "Pune",
        state: "Maharashtra",
        country: "India",
        coordinates: {
          lat: 18.5404,
          lng: 73.8967
        }
      },
      reported_by: {
        user_id: 105,
        username: "safety_first",
        contact: "optional"
      },
      media: ["video3.mp4"],
      priority: "medium",
      status: "in_progress",
      assigned_to: "Animal Control Department",
      created_at: "2026-03-25T12:00:00Z",
      updated_at: "2026-03-25T15:30:00Z",
      verified: true
    }
  ]
}

const listingSlice = createSlice({
  name: 'listing',
  initialState,
  reducers: {
    addListing: (state, action) => {
      state.listings.push(action.payload)
    },
    removeListing: (state, action) => {
      state.listings = state.listings.filter(listing => listing.id !== action.payload)
    },
    updateListing: (state, action) => {
      const { id, ...updates } = action.payload
      const listing = state.listings.find(listing => listing.id === id)
      if (listing) {
        Object.assign(listing, updates)
      }
    }
  }
})

export const { addListing, removeListing, updateListing } = listingSlice.actions
export default listingSlice.reducer
