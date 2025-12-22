export const StatusCard = ({ type }: { type: "voted" | "locked" | "not_started" }) => {
  const configs = {
    voted: { label: "Vote Completed", icon: "✅", bg: "bg-green-100", text: "text-green-700" },
    locked: { label: "Voting Paused", icon: "🔒", bg: "bg-orange-100", text: "text-orange-700" },
    not_started: { label: "Coming Soon", icon: "⏳", bg: "bg-blue-100", text: "text-blue-700" },
  };

  const { label, icon, bg, text } = configs[type];

  return (
    <div className={`flex items-center gap-3 px-6 py-3 rounded-2xl mb-6 shadow-sm border ${bg} ${text} animate-pulse`}>
      <span className="text-xl">{icon}</span>
      <span className="font-bold text-sm tracking-tight">{label}</span>
    </div>
  );
};