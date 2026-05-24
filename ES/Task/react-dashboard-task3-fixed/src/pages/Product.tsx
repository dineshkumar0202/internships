import React from "react";
import { Box, Typography, Grid,  } from "@mui/material";
import Header from "../SpecifiedComponents/Product/Header";
import ProductCard from "../SpecifiedComponents/Product/ProductCard";

export default function Product() {
  return (
    <Box width="100%" py={10} px={4}>
      {/* Page Heading */}
      <Typography
        variant="h5"
        fontWeight={700}
        sx={{ color: "#1e293b", mb: 3 }}
      >
        Products
      </Typography>

        <Box>
             <Header />
        </Box>
        <Grid>
            <ProductCard />
        </Grid>
    </Box>
  );
}
