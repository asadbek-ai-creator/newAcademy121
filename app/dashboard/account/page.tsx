import ProfileCard from '@/components/account/ProfileCard'
import SecurityCard from '@/components/account/SecurityCard'
import DangerZoneCard from '@/components/account/DangerZoneCard'

export default function AccountPage() {
  return (
    <div className="space-y-8 p-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Account Settings</h1>
      </div>

      {/* Profile Section */}
      <section>
        <ProfileCard />
      </section>

      {/* Security Section */}
      <section>
        <SecurityCard />
      </section>

      {/* Danger Zone Section */}
      <section>
        <DangerZoneCard />
      </section>
    </div>
  )
}
