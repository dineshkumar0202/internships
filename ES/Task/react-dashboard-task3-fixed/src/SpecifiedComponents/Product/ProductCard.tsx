import React, { useEffect, useState } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Rating,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ProductJSON from "../../data/Product.json";
import { Products } from "../../types/Product";

const ProductCard: React.FC = () => {
  const [productCard, setProductCard] = useState<Products | null>(null);

  useEffect(() => {
    setProductCard(ProductJSON); 
  }, []);

  if (!productCard) return <Typography>Loading...</Typography>;

  return (
    <Card sx={{ p: 2, borderRadius: 3 }}>
      <CardMedia
        component="img"
        height="200"
        image={`/images/${productCard.image}`}  // Public folder image
        alt={productCard.name}
        style={{ objectFit: "contain" }}
      />

      <CardContent>
        <Typography variant="h6">{productCard.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {}
        </Typography>

        <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
          ${productCard.price}
        </Typography>

        <Button variant="outlined" sx={{ mt: 2 }} fullWidth>
          Edit Product
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
