import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ReferenceLine,
  ReferenceDot,
  ResponsiveContainer,
} from "recharts";

export default function BulletChart({ stats }) {
  if (!stats) return null;

  const { min, max, overallAvg, myIndex } = stats;

  // 안전장치 (0으로만 들어올 때 대비)
  const safeMyIndex = myIndex < min ? min : myIndex > max ? max : myIndex;
  console.log("BulletChart stats:", stats);
  const data = [
    {
      name: "Index",
      range: max - min,
    },
  ];

  return (
    <div style={{ width: "100%", height: 130 }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 25, right: 40, left: 10, bottom: 10 }}
        >
          <XAxis type="number" domain={[min, max]} tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="name" hide />

          {/* Min ~ Max 범위 */}
          <Bar
            dataKey="range"
            fill="#E5E7EB"
            barSize={18}
            background={{ fill: "#F3F4F6" }}
          />

          {/* 평균 */}
          <ReferenceLine
            x={overallAvg}
            stroke="#F59E0B"
            strokeWidth={2}
            strokeDasharray="4 4"
            label={{
              value: `신청자 평균 지수 ${overallAvg}`,
              position: "top",
              fontSize: 12,
              fill: "#F59E0B",
            }}
          />

          {/* 내 지수 */}
          {myIndex != 0 && (
            <ReferenceDot
              x={myIndex}
              y="Index"
              r={7}
              fill={myIndex >= overallAvg ? "#2563EB" : "#F97316"}
              stroke="white"
              strokeWidth={2}
              label={{
                value: `내 지수 ${myIndex}`,
                position: "top",
                fontSize: 12,
              }}
            />
          )}
          <ReferenceDot
            x={min}
            y="Index"
            r={5}
            fill="#10B981"
            stroke="white"
            strokeWidth={1}
            label={{
              value: `신청자 최소 ${min}`,
              position: "bottom",
              fontSize: 10,
              fill: "#10B981",
            }}
          />
          <ReferenceDot
            x={max}
            y="Index"
            r={5}
            fill="#4F46E5"
            stroke="white"
            strokeWidth={1}
            label={{
              value: `신청자 최대 ${max}`,
              position: "bottom",
              fontSize: 10,
              fill: "#4F46E5",
            }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
