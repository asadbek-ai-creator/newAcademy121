import StatCard from '@/components/StatCard'
import AccountCard from '@/components/AccountCard'
import CallToActionCard from '@/components/CallToActionCard'
import { Plus } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="space-y-8 p-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
      </div>

      {/* Aggregate Stats Section */}
      <div className="grid grid-cols-3 gap-6">
        <StatCard title="Total Messages" value="12,453" />
        <StatCard title="Total Leads" value="385" />
        <StatCard title="Conversion Rate" value="3.1%" />
      </div>

      {/* Connected Accounts Section */}
      <div>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">Your Accounts</h2>
          <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700">
            <Plus className="h-5 w-5" />
            Add Account
          </button>
        </div>

        <div className="space-y-4">
          <AccountCard
            platform="instagram"
            username="myinstagram"
            stats={{ messages: 7234, leads: 156 }}
            status="Active"
          />
          <AccountCard
            platform="telegram"
            username="mybot"
            stats={{ messages: 5219, leads: 229 }}
            status="Active"
          />
        </div>
      </div>

      {/* Call to Action Section */}
      <CallToActionCard />
    </div>
  )
}
