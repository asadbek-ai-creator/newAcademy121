export default function CallToActionCard() {
  return (
    <div className="rounded-lg bg-white p-8 text-center shadow-sm">
      <h3 className="text-2xl font-bold text-slate-900">Your Bot is Ready to Learn!</h3>
      <p className="mt-2 text-slate-600">
        Configure your bot settings and start automating your DM responses
      </p>
      <button className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700">
        Go to Bot Settings
      </button>
    </div>
  )
}
