// import { useEffect } from "react";
import { Box, Card, Typography } from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import type { StatItem } from "../types";


// Import all icons
import Icon1 from "../assets/Icon.png";
import Icon2 from "../assets/icon2.png";
import Icon3 from "../assets/icon3.png";
import Icon4 from "../assets/icon4.png";

// Map JSON paths → real imports
const ICON_MAP: Record<string, string> = {
   user: Icon1,
  order: Icon2,
  sales: Icon3,
  pending: Icon4,
};

interface Props {
  item: StatItem;
}

const StatCard = ({ item }: Props) => {
  const isUp = item.trend === "up";
  const TrendIcon = isUp ? ArrowUpwardIcon : ArrowDownwardIcon;
  const trendColor = isUp ? "#10b981" : "#ef4444";

  const [percentage, ...rest] = item.helperText.split(" ");
  const restText = rest.join(" ");

  return (
    <Card
      sx={{
        p: 2.5,
        borderRadius: "20px",
        bgcolor: "#fff",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
      }}
    >
      <Box display="flex" justifyContent="space-between" mb={1}>
        <Typography fontSize={14} color="#64748b">
          {item.label}
        </Typography>

        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: item.iconBg,
          }}
        >
          <img
            src={ICON_MAP[item.icon]}
            alt="icon"
            width={22}
            height={22}
          />
        </Box>
      </Box>

      <Typography fontSize={28} fontWeight={700}>
        {item.value}
      </Typography>

      <Box display="flex" alignItems="center" gap={1}>
        <TrendIcon sx={{ color: trendColor, fontSize: 18 }} />
        <Typography fontSize={14} fontWeight={600} color={trendColor}>
          {percentage}
        </Typography>
        <Typography fontSize={13} color="#64748b">
          {restText}
        </Typography>
      </Box>
    </Card>
  );
};

export default StatCard;
