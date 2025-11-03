'use client'

import { useState } from 'react'

export default function BotConfigCard() {
  const [prompt, setPrompt] = useState(
    'You are a helpful manager for an education center. Be friendly and polite. Provide information about our courses. To sign up a student, ask for their full name and phone number.'
  )
  const [isSaving, setIsSaving] = useState(false)
  const [savedMessage, setSavedMessage] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    setSavedMessage(false)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    setIsSaving(false)
    setSavedMessage(true)

    // Hide message after 3 seconds
    setTimeout(() => setSavedMessage(false), 3000)
  }

  return (
    <div className="rounded-lg bg-white p-8 shadow-sm">
      {/* Card Header */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">AI Bot Configuration</h2>
        <p className="mt-2 text-sm text-slate-600">
          Provide clear instructions for your AI assistant. Define its role, tone of voice, and the
          specific information it needs to collect from users.
        </p>
      </div>

      {/* Text Area */}
      <div className="mb-6">
        <label htmlFor="prompt" className="block text-sm font-medium text-slate-700 mb-2">
          Bot Prompt
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={8}
          placeholder="Example: You are a helpful manager for an education center. Be friendly and polite. Provide information about our courses. To sign up a student, ask for their full name and phone number."
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
        />
      </div>

      {/* Success Message */}
      {savedMessage && (
        <div className="mb-6 rounded-lg bg-green-50 p-4 border border-green-200">
          <p className="text-sm font-medium text-green-800">Configuration saved successfully!</p>
        </div>
      )}

      {/* Action Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition duration-200 disabled:cursor-not-allowed"
        >
          {isSaving ? 'Saving...' : 'Save Configuration'}
        </button>
      </div>
    </div>
  )
}
