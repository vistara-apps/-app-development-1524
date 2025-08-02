import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import { useAI } from '../contexts/AIContext'
import { 
  Plus, 
  Send, 
  Clock, 
  Mail as MailIcon, 
  MessageSquare,
  Zap,
  Copy,
  RefreshCw,
  Edit3,
  User,
  Building
} from 'lucide-react'

export default function Outreach() {
  const { leads, addInteraction } = useData()
  const { generatePersonalizedEmail, generateEmailSubject, loading } = useAI()
  const [selectedLead, setSelectedLead] = useState('')
  const [emailTemplate, setEmailTemplate] = useState('outreach')
  const [generatedSubject, setGeneratedSubject] = useState('')
  const [generatedEmail, setGeneratedEmail] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      name: 'Q1 Tech Outreach',
      status: 'active',
      sent: 24,
      opened: 18,
      replied: 6,
      scheduled: 'Daily at 9 AM'
    },
    {
      id: 2,
      name: 'Follow-up Campaign',
      status: 'paused',
      sent: 42,
      opened: 31,
      replied: 12,
      scheduled: 'Every 3 days'
    }
  ])

  const emailTemplates = [
    { value: 'outreach', label: 'Initial Outreach' },
    { value: 'follow-up', label: 'Follow-up' },
    { value: 'proposal', label: 'Proposal Follow-up' },
    { value: 'check-in', label: 'Quarterly Check-in' }
  ]

  const handleGenerateEmail = async () => {
    if (!selectedLead) return
    
    const lead = leads.find(l => l.id === parseInt(selectedLead))
    if (!lead) return

    try {
      const emailContent = await generatePersonalizedEmail(lead, emailTemplate)
      const subject = await generateEmailSubject(lead, emailContent)
      
      setGeneratedEmail(emailContent)
      setGeneratedSubject(subject)
      setIsEditing(false)
    } catch (error) {
      console.error('Error generating email:', error)
    }
  }

  const handleSendEmail = async () => {
    if (!selectedLead || !generatedEmail) return
    
    const lead = leads.find(l => l.id === parseInt(selectedLead))
    if (!lead) return

    try {
      // Simulate sending email
      await addInteraction({
        leadId: lead.id,
        type: 'email',
        content: `Sent: ${generatedSubject}`,
        outcome: 'sent'
      })
      
      // Reset form
      setGeneratedEmail('')
      setGeneratedSubject('')
      setSelectedLead('')
      
      alert('Email sent successfully!')
    } catch (error) {
      console.error('Error sending email:', error)
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Outreach</h1>
        <p className="text-gray-600">Create and manage personalized email campaigns</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Email Composer */}
        <div className="lg:col-span-2 space-y-6">
          {/* Campaign Settings */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create Outreach Email</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Lead
                </label>
                <select
                  value={selectedLead}
                  onChange={(e) => setSelectedLead(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose a lead...</option>
                  {leads.map(lead => (
                    <option key={lead.id} value={lead.id}>
                      {lead.name} - {lead.company}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Template
                </label>
                <select
                  value={emailTemplate}
                  onChange={(e) => setEmailTemplate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {emailTemplates.map(template => (
                    <option key={template.value} value={template.value}>
                      {template.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <button
              onClick={handleGenerateEmail}
              disabled={!selectedLead || loading}
              className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <Zap className="h-4 w-4 mr-2" />
              {loading ? 'Generating...' : 'Generate AI Email'}
            </button>
          </div>

          {/* Email Preview */}
          {generatedEmail && (
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Generated Email</h3>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => copyToClipboard(`Subject: ${generatedSubject}\n\n${generatedEmail}`)}
                      className="text-gray-500 hover:text-gray-700"
                      title="Copy to clipboard"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <button
                      onClick={handleGenerateEmail}
                      disabled={loading}
                      className="text-gray-500 hover:text-gray-700"
                      title="Regenerate"
                    >
                      <RefreshCw className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="text-gray-500 hover:text-gray-700"
                      title="Edit"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject Line
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={generatedSubject}
                      onChange={(e) => setGeneratedSubject(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <div className="px-3 py-2 bg-gray-50 rounded-md text-gray-900">
                      {generatedSubject}
                    </div>
                  )}
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Content
                  </label>
                  {isEditing ? (
                    <textarea
                      value={generatedEmail}
                      onChange={(e) => setGeneratedEmail(e.target.value)}
                      rows={12}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <div className="px-3 py-2 bg-gray-50 rounded-md whitespace-pre-wrap text-gray-900">
                      {generatedEmail}
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    {selectedLead && leads.find(l => l.id === parseInt(selectedLead))?.email}
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setGeneratedEmail('')}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSendEmail}
                      className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 flex items-center"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Send Email
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Active Campaigns */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Active Campaigns</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  <Plus className="h-4 w-4 inline mr-1" />
                  New Campaign
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {campaigns.map(campaign => (
                  <div key={campaign.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{campaign.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        campaign.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {campaign.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-gray-900">{campaign.sent}</div>
                        <div className="text-xs text-gray-500">Sent</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-blue-600">{campaign.opened}</div>
                        <div className="text-xs text-gray-500">Opened</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-green-600">{campaign.replied}</div>
                        <div className="text-xs text-gray-500">Replied</div>
                      </div>
                    </div>
                    
                    <div className="text-xs text-gray-600">
                      <Clock className="h-3 w-3 inline mr-1" />
                      {campaign.scheduled}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">This Month</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <MailIcon className="h-5 w-5 text-blue-600 mr-2" />
                  <span className="text-gray-700">Emails Sent</span>
                </div>
                <span className="font-semibold text-gray-900">66</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <MessageSquare className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-gray-700">Responses</span>
                </div>
                <span className="font-semibold text-gray-900">18</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <User className="h-5 w-5 text-purple-600 mr-2" />
                  <span className="text-gray-700">New Contacts</span>
                </div>
                <span className="font-semibold text-gray-900">8</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Building className="h-5 w-5 text-orange-600 mr-2" />
                  <span className="text-gray-700">Meetings Booked</span>
                </div>
                <span className="font-semibold text-gray-900">5</span>
              </div>
            </div>
          </div>

          {/* Email Tips */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">Email Tips</h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• Keep subject lines under 50 characters</li>
              <li>• Personalize with specific pain points</li>
              <li>• Include a clear call-to-action</li>
              <li>• Follow up within 3-5 business days</li>
              <li>• A/B test different approaches</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}