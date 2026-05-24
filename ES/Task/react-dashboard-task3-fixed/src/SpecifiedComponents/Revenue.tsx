import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Select,
  MenuItem,
} from "@mui/material";
import { RevenuePoint } from "../types";
  import revenue from "../data/mockData.json";

const Revenue: React.FC = () => {
  const [data, setData] = useState<RevenuePoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setData(revenue.revenue);
  })
  // Fetch JSON data
 useEffect(() => {
  fetch("../data/mockData.json")
    .then((res) => {
      console.log("Response:", res);
      return res.json();
    })
    .then((json) => {
      console.log("Loaded JSON:", json);
      setData(json.revenue);
      setLoading(false);
    })
    .catch((err) => {
      console.error("Fetch error:", err);
      setLoading(false);
    });
}, []);


  if (loading) return <Typography>Loading…</Typography>;
//   if (!data.length) return <Typography>No revenue data found.</Typography>;

  // Chart size & math helpers
  const W = 900;
  const H = 320;
  const PX = 60;
  const PY = 40;
  const maxValue = 100;

  const usableW = W - PX * 2;
  const usableH = H - PY * 2;

  const x = (i: number) => PX + (i / (data.length - 1)) * usableW;
  const y = (v: number) => PY + (1 - v / maxValue) * usableH;

  // Smooth Bézier curve
  const createSmoothPath = (pts: { value: number }[]) => {
    if (!pts.length) return "";

    let d = `M ${x(0)} ${y(pts[0].value)}`;

    for (let i = 1; i < pts.length; i++) {
      const prevX = x(i - 1);
      const prevY = y(pts[i - 1].value);
      const currX = x(i);
      const currY = y(pts[i].value);

      const midX = (prevX + currX) / 2;
      const midY = (prevY + currY) / 2;

      d += ` Q ${prevX} ${prevY}, ${midX} ${midY}`;
    }

    d += ` T ${x(pts.length - 1)} ${y(pts[pts.length - 1].value)}`;
    return d;
  };

  // Build point arrays
  const pointsSales = data.map((p) => ({
    id: p.id,
    label: p.label,
    value: p.sales,
  }));

  const pointsProfit = data.map((p) => ({
    id: p.id,
    label: p.label,
    value: p.profit,
  }));

  const salesPath = createSmoothPath(pointsSales);
  const profitPath = createSmoothPath(pointsProfit);

  return (
    <Card
      sx={{
        borderRadius: "20px",
        p: 3,
        bgcolor: "#fff",
        boxShadow: "0 4px 25px rgba(0,0,0,0.05)",
      }}
    >
      <CardContent sx={{ pb: 1 }}>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography variant="h6" fontWeight={600}>
            Revenue
          </Typography>

          <Select
            size="small"
            defaultValue="october"
            sx={{
              borderRadius: "12px",
              height: 36,
              bgcolor: "#f8fafc",
              "& fieldset": { borderColor: "#e2e8f0" },
            }}
          >
            <MenuItem value="october">October</MenuItem>
          </Select>
        </Box>

        {/* Chart */}
        <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`}>
          {[20, 40, 60, 80, 100].map((tick) => (
            <g key={tick}>
              <line
                x1={PX}
                x2={W - PX}
                y1={y(tick)}
                y2={y(tick)}
                stroke="#eef2f7"
                strokeWidth={1}
              />
              <text x={PX - 35} y={y(tick) + 5} fill="#94a3b8" fontSize="12">
                {tick}%
              </text>
            </g>
          ))}

          {/* PROFIT AREA */}
          <path
            d={`${profitPath}
              L ${x(data.length - 1)} ${H - PY}
              L ${x(0)} ${H - PY}
              Z`}
            fill="#c084fc"
            fillOpacity="0.8"
          />

          {/* SALES AREA */}
          <path
            d={`${salesPath}
              L ${x(data.length - 1)} ${H - PY}
              L ${x(0)} ${H - PY}
              Z`}
            fill="#ff7f50"
            fillOpacity="1"
          />

          {/* Lines */}
          <path d={profitPath} stroke="#c084fc" strokeWidth="0" fill="none" />
          <path d={salesPath} stroke="#ff7f50" strokeWidth="1" fill="none" />
        </svg>

        {/* Legend */}
        <Box display="flex" justifyContent="center" mt={1}>
          <Box display="flex" alignItems="center" px={2}>
            <Box
              sx={{
                width: 10,
                height: 10,
                bgcolor: "#ff7f50", 
                mr: 1,
                borderRadius: "50%",
              }}
            />
            <Typography>Sales</Typography>
          </Box>

          <Box display="flex" alignItems="center" px={2}>
            <Box
              sx={{
                width: 10,
                height: 10,
                bgcolor: "#c084fc",
                mr: 1,
                borderRadius: "50%",
              }}
            />
            <Typography>Profit</Typography>
          </Box>
        </Box>

        {/* X-labels */}
        <Box
          mt={2}
          display="grid"
          gridTemplateColumns={`repeat(${data.length}, 1fr)`}
          textAlign="center"
        >
          {data.map((p) => (
            <Typography key={p.id} fontSize={12} color="#6b7280">
              {p.label}
            </Typography>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default Revenue;
