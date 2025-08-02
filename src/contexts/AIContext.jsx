import React, { createContext, useContext, useState } from 'react'
import OpenAI from 'openai'

const AIContext = createContext()

export function useAI() {
  const context = useContext(AIContext)
  if (!context) {
    throw new Error('useAI must be used within an AIProvider')
  }
  return context
}

export function AIProvider({ children }) {
  const [loading, setLoading] = useState(false)

  const openai = new OpenAI({
    apiKey: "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",
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  })

  const generatePersonalizedEmail = async (lead, template = 'outreach') => {
    setLoading(true)
    try {
      const prompt = `Generate a personalized ${template} email for a sales prospect with the following information:
      
      Name: ${lead.name}
      Company: ${lead.company}
      Job Title: ${lead.job_title}
      Industry: ${lead.industry}
      Pain Points: ${lead.pain_points?.join(', ') || 'Not specified'}
      Budget: ${lead.budget || 'Not specified'}
      Timeline: ${lead.timeline || 'Not specified'}
      
      The email should be:
      - Professional but conversational
      - Focused on their specific pain points
      - Include a clear value proposition
      - Have a compelling call-to-action
      - Be concise (under 200 words)
      
      Please provide just the email content without subject line.`

      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 300,
        temperature: 0.7,
      })

      return response.choices[0].message.content.trim()
    } catch (error) {
      console.error('Error generating email:', error)
      throw new Error('Failed to generate personalized email')
    } finally {
      setLoading(false)
    }
  }

  const generateEmailSubject = async (lead, emailContent) => {
    setLoading(true)
    try {
      const prompt = `Generate a compelling email subject line for this sales outreach email:
      
      Recipient: ${lead.name} at ${lead.company}
      Email Content: ${emailContent}
      
      The subject line should be:
      - Attention-grabbing but not spammy
      - Relevant to their business
      - Under 50 characters
      - Personalized when possible
      
      Provide only the subject line, no quotes or additional text.`

      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 50,
        temperature: 0.7,
      })

      return response.choices[0].message.content.trim()
    } catch (error) {
      console.error('Error generating subject:', error)
      throw new Error('Failed to generate email subject')
    } finally {
      setLoading(false)
    }
  }

  const generateSalesProposal = async (lead) => {
    setLoading(true)
    try {
      const prompt = `Generate a personalized sales proposal for:
      
      Prospect: ${lead.name}
      Company: ${lead.company}
      Industry: ${lead.industry}
      Pain Points: ${lead.pain_points?.join(', ') || 'General business growth'}
      Budget Range: ${lead.budget || 'To be discussed'}
      Timeline: ${lead.timeline || 'Flexible'}
      
      Create a structured proposal including:
      1. Executive Summary
      2. Problem Statement
      3. Proposed Solution
      4. Benefits & ROI
      5. Implementation Timeline
      6. Investment Overview
      7. Next Steps
      
      Keep it professional and focused on their specific needs.`

      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 800,
        temperature: 0.6,
      })

      return response.choices[0].message.content.trim()
    } catch (error) {
      console.error('Error generating proposal:', error)
      throw new Error('Failed to generate sales proposal')
    } finally {
      setLoading(false)
    }
  }

  const analyzeLeadQuality = async (lead) => {
    setLoading(true)
    try {
      const prompt = `Analyze the quality of this sales lead and provide insights:
      
      Company: ${lead.company}
      Industry: ${lead.industry}
      Job Title: ${lead.job_title}
      Pain Points: ${lead.pain_points?.join(', ') || 'Not specified'}
      Budget: ${lead.budget || 'Not specified'}
      Timeline: ${lead.timeline || 'Not specified'}
      
      Provide:
      1. Lead Score (1-100)
      2. Key Strengths
      3. Potential Challenges
      4. Recommended Approach
      5. Priority Level (High/Medium/Low)
      
      Format as JSON with these fields: score, strengths, challenges, approach, priority`

      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 400,
        temperature: 0.5,
      })

      return JSON.parse(response.choices[0].message.content.trim())
    } catch (error) {
      console.error('Error analyzing lead:', error)
      // Return default analysis if AI fails
      return {
        score: 75,
        strengths: ['Identified pain points', 'Clear timeline'],
        challenges: ['Budget not confirmed'],
        approach: 'Focus on value proposition',
        priority: 'Medium'
      }
    } finally {
      setLoading(false)
    }
  }

  const value = {
    loading,
    generatePersonalizedEmail,
    generateEmailSubject,
    generateSalesProposal,
    analyzeLeadQuality
  }

  return (
    <AIContext.Provider value={value}>
      {children}
    </AIContext.Provider>
  )
}