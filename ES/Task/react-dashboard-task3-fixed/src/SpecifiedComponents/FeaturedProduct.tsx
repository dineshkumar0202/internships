import React, { useEffect, useState } from "react";
import { Box, Card, Typography, IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { FeaturedProduct } from "../types";

import mockData from "../data/mockData.json";

const FeaturedProductCard: React.FC = () => {
  const [product, setProduct] = useState<FeaturedProduct | null>(null);

  // Load from imported JSON (no fetch needed)
  useEffect(() => {
    setProduct(mockData.featuredProduct);
  }, []);

  if (!product) return <Typography>Loading...</Typography>;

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
      <Typography fontSize={17} fontWeight={600}>
        Featured Product
      </Typography>

      {/* Arrows */}
      <Box display="flex" justifyContent="space-between" width="100%" px={2} mt={10}>
        <IconButton sx={{ bgcolor: "#f1f5f9" }}>
          <ChevronLeftIcon />
        </IconButton>

        <IconButton sx={{ bgcolor: "#f1f5f9" }}>
          <ChevronRightIcon />
        </IconButton>
      </Box>

      {/* Product Details */}
      <Box textAlign="center" mt={14} >
        <Typography fontSize={15} fontWeight={500}>
          {product.name}
        </Typography>

        <Typography
          fontSize={15}
          fontWeight={600}
          sx={{ color: "#3b82f6", mt: 1 }}
        >
          ${product.price.toFixed(2)}
        </Typography>
      </Box>
    </Card>
  );
};

export default FeaturedProductCard;
