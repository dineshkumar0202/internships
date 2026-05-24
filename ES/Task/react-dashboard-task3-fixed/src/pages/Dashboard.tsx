import React from "react";
import { Box, Grid, Typography } from "@mui/material";

import Sidebar from "../WrapperComponents/Sidebar";
import Topbar from "../WrapperComponents/Topbar";
import StatCard from "../SpecifiedComponents/StatCard";
import SalesChart from "../SpecifiedComponents/SalesChart";
import DealsTable from "../SpecifiedComponents/DealsTable";
import Revenue from "../SpecifiedComponents/Revenue";
import CustomerChart from "../SpecifiedComponents/CustomerChart";
import FeaturedProductCard from "../SpecifiedComponents/FeaturedProduct";
import SalesAnalytics from "../SpecifiedComponents/SalesAnalytics";

import data from "../data/mockData.json";
// import type { Deal, SalePoint, StatItem } from "../types";

const Dashboard: React.FC = () => {
  const stats = data.stats;
  const sales = data.sales;
  const deals = data.deals;

  return (
    <Box display="flex" height="100vh" bgcolor="#f8fafc">
      {/* Sidebar */}
      

      {/* MAIN AREA */}
      <Box flex={1} display="flex" flexDirection="column">
       

        <Box px={4} py={3}>
          {/* PAGE TITLE */}
          <Typography
            variant="h5"
            fontWeight={700}
            sx={{ color: "#1e293b", mb: 3 }}
          >
            Dashboard
          </Typography>

          {/* STATS GRID */}
          <Grid container spacing={1} mb={4}>
            {stats.map((item) => (
              <Grid item xs={12} sm={6} md={3} key={item.id}>
                <StatCard item={item} />
              </Grid>
            ))}
          </Grid>

          {/* SALES CHART */}
          <Box mb={4}>
            <SalesChart data={sales} />
          </Box>

          {/* DEALS TABLE */}
          <Box mb={4}>
            <DealsTable deals={deals} />
          </Box>

          {/* REVENUE CHART */}
          <Box mb={4}>
            <Revenue />
          </Box>

          {/* 3-COLUMN WIDGET ROW */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              gap: 2,
              mb: 4,
              flexWrap: "wrap", // makes layout responsive
            }}
          >
            {/* Customers Chart */}
            <Box sx={{ flex: 1, minWidth: "120px" }}>
              <CustomerChart />
            </Box>

            {/* Featured Product */}
            <Box sx={{ flex: 1, minWidth: "120px" }}>
              <FeaturedProductCard />
            </Box>

            {/* Sales Analytics */}
            <Box sx={{ flex: 1, minWidth: "120px" }}>
              <SalesAnalytics />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
