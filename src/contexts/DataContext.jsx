import React, { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export function DataProvider({ children }) {
  const [leads, setLeads] = useState([])
  const [interactions, setInteractions] = useState([])
  const [campaigns, setCampaigns] = useState([])

  useEffect(() => {
    // Load initial data
    loadMockData()
  }, [])

  const loadMockData = () => {
    const mockLeads = [
      {
        id: 1,
        name: 'Sarah Johnson',
        email: 'sarah@techcorp.com',
        company: 'TechCorp Inc',
        industry: 'Technology',
        job_title: 'VP of Sales',
        pain_points: ['Lead generation', 'Sales efficiency'],
        budget: '$10,000-50,000',
        timeline: 'Q1 2024',
        status: 'new',
        score: 85
      },
      {
        id: 2,
        name: 'Mike Chen',
        email: 'mike@startup.io',
        company: 'Startup.io',
        industry: 'Software',
        job_title: 'Founder',
        pain_points: ['Customer acquisition', 'Scaling sales'],
        budget: '$5,000-25,000',
        timeline: 'Immediate',
        status: 'contacted',
        score: 92
      },
      {
        id: 3,
        name: 'Emily Rodriguez',
        email: 'emily@agency.com',
        company: 'Creative Agency',
        industry: 'Marketing',
        job_title: 'Business Development Manager',
        pain_points: ['Client outreach', 'Proposal automation'],
        budget: '$2,000-10,000',
        timeline: 'Q2 2024',
        status: 'qualified',
        score: 78
      }
    ]

    const mockInteractions = [
      {
        id: 1,
        leadId: 1,
        type: 'email',
        content: 'Initial outreach email sent',
        timestamp: new Date(Date.now() - 86400000),
        outcome: 'sent'
      },
      {
        id: 2,
        leadId: 2,
        type: 'email',
        content: 'Follow-up email sent',
        timestamp: new Date(Date.now() - 43200000),
        outcome: 'opened'
      },
      {
        id: 3,
        leadId: 2,
        type: 'call',
        content: 'Discovery call scheduled',
        timestamp: new Date(),
        outcome: 'scheduled'
      }
    ]

    setLeads(mockLeads)
    setInteractions(mockInteractions)
  }

  const addLead = (lead) => {
    const newLead = {
      ...lead,
      id: Date.now(),
      status: 'new',
      score: Math.floor(Math.random() * 40) + 60
    }
    setLeads(prev => [...prev, newLead])
    return newLead
  }

  const updateLead = (id, updates) => {
    setLeads(prev => prev.map(lead => 
      lead.id === id ? { ...lead, ...updates } : lead
    ))
  }

  const addInteraction = (interaction) => {
    const newInteraction = {
      ...interaction,
      id: Date.now(),
      timestamp: new Date()
    }
    setInteractions(prev => [...prev, newInteraction])
    return newInteraction
  }

  const getLeadInteractions = (leadId) => {
    return interactions.filter(interaction => interaction.leadId === leadId)
  }

  const value = {
    leads,
    interactions,
    campaigns,
    addLead,
    updateLead,
    addInteraction,
    getLeadInteractions
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}