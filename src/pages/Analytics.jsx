import React, { useState } from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Mail, 
  Calendar,
  DollarSign,
  Target,
  Clock
} from 'lucide-react'

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('30d')

  const metrics = [
    {
      name: 'Total Revenue',
      value: '$124,500',
      change: '+18.2%',
      changeType: 'positive',
      icon: DollarSign
    },
    {
      name: 'Conversion Rate',
      value: '24.5%',
      change: '+5.1%',
      changeType: 'positive',
      icon: Target
    },
    {
      name: 'Avg. Deal Size',
      value: '$15,625',
      change: '+12.3%',
      changeType: 'positive',
      icon: TrendingUp
    },
    {
      name: 'Sales Cycle',
      value: '32 days',
      change: '-4.2%',
      changeType: 'positive',
      icon: Clock
    }
  ]

  const pipelineData = [
    { stage: 'New Leads', count: 45, value: '$450K' },
    { stage: 'Contacted', count: 32, value: '$320K' },
    { stage: 'Qualified', count: 28, value: '$280K' },
    { stage: 'Proposal Sent', count: 18, value: '$225K' },
    { stage: 'Negotiation', count: 12, value: '$180K' },
    { stage: 'Closed Won', count: 8, value: '$125K' }
  ]

  const emailPerformance = [
    { campaign: 'Q1 Tech Outreach', sent: 150, opened: 120, clicked: 45, replied: 18 },
    { campaign: 'Follow-up Campaign', sent: 89, opened: 72, clicked: 32, replied: 14 },
    { campaign: 'Proposal Follow-up', sent: 64, opened: 58, clicked: 28, replied: 12 },
    { campaign: 'Check-in Campaign', sent: 42, opened: 35, clicked: 15, replied: 8 }
  ]

  const leadSources = [
    { source: 'LinkedIn', leads: 45, percentage: 35 },
    { source: 'Website', leads: 32, percentage: 25 },
    { source: 'Referrals', leads: 25, percentage: 20 },
    { source: 'Cold Email', leads: 18, percentage: 14 },
    { source: 'Events', leads: 8, percentage: 6 }
  ]

  const getChangeColor = (changeType) => {
    return changeType === 'positive' ? 'text-green-600' : 'text-red-600'
  }

  const calculateOpenRate = (opened, sent) => {
    return sent > 0 ? Math.round((opened / sent) * 100) : 0
  }

  const calculateClickRate = (clicked, sent) => {
    return sent > 0 ? Math.round((clicked / sent) * 100) : 0
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600">Track your sales performance and insights</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <div key={metric.name} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{metric.name}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
              </div>
              <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <metric.icon className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <span className={`text-sm font-medium ${getChangeColor(metric.changeType)}`}>
                {metric.change}
              </span>
              <span className="text-sm text-gray-500 ml-2">vs previous period</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Pipeline */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Sales Pipeline</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {pipelineData.map((stage, index) => (
                <div key={stage.stage} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{stage.stage}</span>
                      <span className="text-sm text-gray-600">{stage.count} leads</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 rounded-full h-2"
                        style={{ width: `${Math.max((stage.count / 45) * 100, 5)}%` }}
                      />
                    </div>
                  </div>
                  <div className="ml-4 text-right">
                    <span className="text-sm font-medium text-gray-900">{stage.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Email Performance */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Email Campaign Performance</h3>
          </div>
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="text-xs text-gray-500 uppercase tracking-wide">
                    <th className="pb-3 text-left">Campaign</th>
                    <th className="pb-3 text-center">Sent</th>
                    <th className="pb-3 text-center">Open Rate</th>
                    <th className="pb-3 text-center">Click Rate</th>
                  </tr>
                </thead>
                <tbody className="space-y-3">
                  {emailPerformance.map((campaign, index) => (
                    <tr key={index} className="text-sm">
                      <td className="py-2 font-medium text-gray-900">{campaign.campaign}</td>
                      <td className="py-2 text-center text-gray-600">{campaign.sent}</td>
                      <td className="py-2 text-center">
                        <span className="font-medium text-green-600">
                          {calculateOpenRate(campaign.opened, campaign.sent)}%
                        </span>
                      </td>
                      <td className="py-2 text-center">
                        <span className="font-medium text-blue-600">
                          {calculateClickRate(campaign.clicked, campaign.sent)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lead Sources */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Lead Sources</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {leadSources.map((source) => (
                <div key={source.source} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{source.source}</span>
                      <span className="text-sm text-gray-600">{source.leads} leads</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 rounded-full h-2"
                        style={{ width: `${source.percentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="ml-4">
                    <span className="text-sm font-medium text-gray-900">{source.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity Summary */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Activity Summary</h3>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Emails Sent</p>
                    <p className="text-xs text-gray-500">This month</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">345</p>
                  <p className="text-xs text-green-600">+12% vs last month</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">New Leads</p>
                    <p className="text-xs text-gray-500">This month</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">128</p>
                  <p className="text-xs text-green-600">+8% vs last month</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Meetings Booked</p>
                    <p className="text-xs text-gray-500">This month</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">24</p>
                  <p className="text-xs text-green-600">+15% vs last month</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Conversion Rate</p>
                    <p className="text-xs text-gray-500">Average</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">18.7%</p>
                  <p className="text-xs text-green-600">+2.3% vs last month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">AI Insights & Recommendations</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center mb-2">
                <TrendingUp className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-medium text-green-900">Best Performing</span>
              </div>
              <p className="text-sm text-green-800">
                LinkedIn outreach campaigns show 35% higher open rates. Consider increasing LinkedIn prospecting efforts.
              </p>
            </div>
            
            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Target className="h-5 w-5 text-yellow-600 mr-2" />
                <span className="font-medium text-yellow-900">Optimization Opportunity</span>
              </div>
              <p className="text-sm text-yellow-800">
                Follow-up emails sent 3-5 days after initial contact have 2x higher response rates.
              </p>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Users className="h-5 w-5 text-blue-600 mr-2" />
                <span className="font-medium text-blue-900">Focus Area</span>
              </div>
              <p className="text-sm text-blue-800">
                Technology companies show highest conversion rates. Consider targeting more tech prospects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}