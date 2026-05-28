export default function GlowCard({ children }) {
  return (
    <div className="p-[1.5px] rounded-xl bg-gradient-to-r from-purple-500 via-blue-500 to-green-400">
      <div className="bg-[#0b0f1a] rounded-xl p-6 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(124,58,237,0.4)]">
        {children}
      </div>
    </div>
  );
}
