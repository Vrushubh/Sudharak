import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { TrendingUp, TrendingDown, BarChart3, PieChart, Activity, Users, AlertTriangle, CheckCircle, Clock } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Analysis = () => {
  const navigate = useNavigate()
  const { listings } = useSelector(state => state.listing)
  const { currentAdmin } = useSelector(state => state.admin)
  
  // Filter reports based on admin's department
  const departmentReports = listings.filter(listing => 
    listing.category.toLowerCase() === currentAdmin.department.toLowerCase()
  )

  // Calculate statistics
  const totalReports = departmentReports.length
  const pendingReports = departmentReports.filter(r => r.status === 'pending').length
  const inProgressReports = departmentReports.filter(r => r.status === 'in_progress').length
  const resolvedReports = departmentReports.filter(r => r.status === 'resolved').length
  
  const highPriorityReports = departmentReports.filter(r => r.priority === 'high').length
  const mediumPriorityReports = departmentReports.filter(r => r.priority === 'medium').length
  const lowPriorityReports = departmentReports.filter(r => r.priority === 'low').length
  
  const verifiedReports = departmentReports.filter(r => r.verified).length
  
  // Calculate resolution rate
  const resolutionRate = totalReports > 0 ? Math.round((resolvedReports / totalReports) * 100) : 0
  
  // Calculate average resolution time (mock data for demo)
  const avgResolutionTime = 3.5 // days
  
  const StatCard = ({ icon: Icon, title, value, change, changeType, color }) => (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <div className={`flex items-center mt-2 text-sm ${changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
              {changeType === 'increase' ? (
                <TrendingUp className="w-4 h-4 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 mr-1" />
              )}
              {change} from last month
            </div>
          )}
        </div>
        <div className={`w-12 h-12 ${color} rounded-full flex items-center justify-center ml-4`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  )

  return (
    <>
      <Navbar/>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Analysis Dashboard</h1>
                <p className="text-sm text-gray-600 mt-1">
                  {currentAdmin.department} Department Performance Metrics
                </p>
              </div>
              <button
                onClick={() => navigate('/dashboard')}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={Users}
              title="Total Reports"
              value={totalReports}
              change="+12%"
              changeType="increase"
              color="bg-blue-500"
            />
            <StatCard
              icon={CheckCircle}
              title="Resolved"
              value={resolvedReports}
              change="+8%"
              changeType="increase"
              color="bg-green-500"
            />
            <StatCard
              icon={Clock}
              title="Pending"
              value={pendingReports}
              change="-5%"
              changeType="decrease"
              color="bg-yellow-500"
            />
            <StatCard
              icon={Activity}
              title="Resolution Rate"
              value={`${resolutionRate}%`}
              change="+3%"
              changeType="increase"
              color="bg-purple-500"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Status Distribution */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Status Distribution</h2>
                <PieChart className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">Pending</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{pendingReports}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">In Progress</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{inProgressReports}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">Resolved</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{resolvedReports}</span>
                </div>
              </div>
            </div>

            {/* Priority Distribution */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Priority Distribution</h2>
                <BarChart3 className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">High Priority</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{highPriorityReports}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">Medium Priority</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{mediumPriorityReports}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">Low Priority</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{lowPriorityReports}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Avg Resolution Time</span>
                  <span className="text-sm font-medium text-gray-900">{avgResolutionTime} days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Verification Rate</span>
                  <span className="text-sm font-medium text-gray-900">
                    {totalReports > 0 ? Math.round((verifiedReports / totalReports) * 100) : 0}%
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Issues</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Street Lights</span>
                  <span className="text-sm font-medium text-gray-900">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Water Leakage</span>
                  <span className="text-sm font-medium text-gray-900">6</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Road Damage</span>
                  <span className="text-sm font-medium text-gray-900">4</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm">
                  Export Report
                </button>
                <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition text-sm">
                  Schedule Review
                </button>
                <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition text-sm">
                  Team Meeting
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default Analysis
