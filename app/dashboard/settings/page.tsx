import BotConfigCard from '@/components/settings/BotConfigCard'
import IntegrationsCard from '@/components/settings/IntegrationsCard'

export default function SettingsPage() {
  return (
    <div className="space-y-8 p-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
      </div>

      {/* Bot Configuration Section */}
      <section>
        <BotConfigCard />
      </section>

      {/* Integrations Section */}
      <section>
        <IntegrationsCard />
      </section>
    </div>
  )
}
