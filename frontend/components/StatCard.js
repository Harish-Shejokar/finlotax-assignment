// One summary card on the dashboard: a title, a big number and a colored dot.
// color = "blue" | "yellow" | "purple" | "green" | "red"
import { card } from "@/lib/styles";

const colors = {
  blue: { circle: "bg-blue-100", dot: "bg-blue-500" },
  yellow: { circle: "bg-yellow-100", dot: "bg-yellow-500" },
  purple: { circle: "bg-purple-100", dot: "bg-purple-500" },
  green: { circle: "bg-green-100", dot: "bg-green-500" },
  red: { circle: "bg-red-100", dot: "bg-red-500" },
};

export default function StatCard({ title, value, color }) {
  return (
    <div className={`${card} flex items-center justify-between p-5`}>
      <div>
        <p className="text-sm text-slate-500">{title}</p>
        <p className="mt-1 text-3xl font-bold text-slate-800">{value}</p>
      </div>
      <div className={`flex h-10 w-10 items-center justify-center rounded-full ${colors[color].circle}`}>
        <div className={`h-3 w-3 rounded-full ${colors[color].dot}`} />
      </div>
    </div>
  );
}
