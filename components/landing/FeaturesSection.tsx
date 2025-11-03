'use client'

import {
  Bot,
  Database,
  Clock,
  MessageCircle,
} from 'lucide-react'

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: <MessageCircle className="h-8 w-8" />,
    title: 'Intelligent Auto-Replies',
    description:
      'AI-powered responses that sound natural and human-like, understanding context and intent to give relevant answers.',
  },
  {
    icon: <Database className="h-8 w-8" />,
    title: 'Automated Lead Collection',
    description:
      'Automatically extract customer information, preferences, and contact details from conversations.',
  },
  {
    icon: <Clock className="h-8 w-8" />,
    title: '24/7 Availability',
    description:
      'Never miss a message. Your bot works around the clock, even while you sleep or focus on other tasks.',
  },
  {
    icon: <Bot className="h-8 w-8" />,
    title: 'Google Sheets Integration',
    description:
      'Leads are automatically saved to Google Sheets in real-time, making it easy to manage and follow up.',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-20 bg-white px-4 py-20 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
            Everything You Need to Automate and Grow
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Powerful features designed to save you time and grow your business
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-xl border border-slate-200 bg-slate-50 p-8 transition-all hover:border-blue-500 hover:bg-blue-50 hover:shadow-lg"
            >
              {/* Icon Container */}
              <div className="mb-4 inline-flex rounded-lg bg-blue-100 p-3 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="mb-3 text-lg font-bold text-slate-900">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
