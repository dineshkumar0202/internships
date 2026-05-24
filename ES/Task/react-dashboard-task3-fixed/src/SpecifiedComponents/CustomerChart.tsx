import React, { useEffect, useState } from "react";
import { Box, Card, Typography } from "@mui/material";
import type { CustomersData } from "../types";
import mockData from "../data/mockData.json";

const R = 80;

const CustomersCard: React.FC = () => {
  const [data, setData] = useState<CustomersData | null>(null);

  // Load data from imported JSON (no fetch needed)
  useEffect(() => {
    setData(mockData.customers);
  }, []);

  if (!data) return <Typography>Loading...</Typography>;

  const { newCustomers, repeatedCustomers, circlePoints } = data;

  const dotCoords = circlePoints.map((_, i) => {
    const angle = (i * 90 * Math.PI) / 180;
    return {
      cx: 100 + R * Math.cos(angle),
      cy: 100 + R * Math.sin(angle),
    };
  });

  return (
    <Card
      sx={{
        p: 3,
        borderRadius: "20px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        bgcolor: "#fff",
        height: "90%",

      }}
    >
      <Typography fontSize={18} fontWeight={600} mb={2}>
        Customers
      </Typography>

      <Box display="flex" justifyContent="center">
        <svg width="200" height="200">
          <circle
            cx="100"
            cy="100"
            r={R}
            stroke="#e8edff"
            strokeWidth="18"
            fill="none"
          />

          {dotCoords.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r="6" fill="#4f46e5" />
          ))}
        </svg>
      </Box>

      <Box display="flex" justifyContent="space-around" mt={1}>
        <Box textAlign="center">
          <Typography fontSize={26} fontWeight={700}>
            {newCustomers.toLocaleString()}
          </Typography>
          <Box display="flex" alignItems="center" justifyContent="center" mt={0.5}>
            <Box sx={{ width: 10, height: 10, bgcolor: "#4f46e5", borderRadius: "50%", mr: 1 }} />
            <Typography fontSize={14} color="#64748b">New Customers</Typography>
          </Box>
        </Box>

        <Box textAlign="center">
          <Typography fontSize={26} fontWeight={700}>
            {repeatedCustomers.toLocaleString()}
          </Typography>
          <Box display="flex" alignItems="center" justifyContent="center" mt={0.5}>
            <Box sx={{ width: 10, height: 10, bgcolor: "#dbe4ff", borderRadius: "50%", mr: 1 }} />
            <Typography fontSize={14} color="#64748b">Repeated</Typography>
          </Box>
        </Box>
      </Box>
    </Card>
  );
};

export default CustomersCard;
