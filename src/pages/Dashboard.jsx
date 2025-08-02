import React from 'react'
import { useData } from '../contexts/DataContext'
import { 
  Users, 
  Mail, 
  TrendingUp, 
  DollarSign,
  Activity,
  Calendar,
  Phone,
  MessageSquare
} from 'lucide-react'

export default function Dashboard() {
  const { leads, interactions } = useData()

  const stats = [
    {
      name: 'Total Leads',
      value: leads.length,
      icon: Users,
      change: '+12%',
      changeType: 'positive'
    },
    {
      name: 'Active Campaigns',
      value: '3',
      icon: Mail,
      change: '+8%',
      changeType: 'positive'
    },
    {
      name: 'Conversion Rate',
      value: '24%',
      icon: TrendingUp,
      change: '+5%',
      changeType: 'positive'
    },
    {
      name: 'Revenue Pipeline',
      value: '$125K',
      icon: DollarSign,
      change: '+18%',
      changeType: 'positive'
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'email',
      message: 'Sent personalized email to Sarah Johnson',
      time: '2 hours ago',
      icon: Mail
    },
    {
      id: 2,
      type: 'call',
      message: 'Scheduled discovery call with Mike Chen',
      time: '4 hours ago',
      icon: Phone
    },
    {
      id: 3,
      type: 'lead',
      message: 'New lead identified: Emily Rodriguez',
      time: '6 hours ago',
      icon: Users
    },
    {
      id: 4,
      type: 'follow-up',
      message: 'Follow-up email sent to TechCorp Inc',
      time: '1 day ago',
      icon: MessageSquare
    }
  ]

  const topLeads = leads
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your sales.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <span className={`text-sm font-medium ${
                stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
              <span className="text-sm text-gray-500 ml-2">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <activity.icon className="h-4 w-4 text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Leads */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Top Leads</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topLeads.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {lead.name}
                    </p>
                    <p className="text-xs text-gray-500">{lead.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center">
                      <div className={`h-2 w-2 rounded-full mr-2 ${
                        lead.status === 'new' ? 'bg-blue-400' :
                        lead.status === 'contacted' ? 'bg-yellow-400' :
                        lead.status === 'qualified' ? 'bg-green-400' : 'bg-gray-400'
                      }`} />
                      <span className="text-xs font-medium text-gray-700">{lead.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Users className="h-5 w-5 text-gray-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Add Lead</span>
            </button>
            <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Mail className="h-5 w-5 text-gray-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Send Campaign</span>
            </button>
            <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Calendar className="h-5 w-5 text-gray-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Schedule Call</span>
            </button>
            <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Activity className="h-5 w-5 text-gray-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">View Analytics</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}