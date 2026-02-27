"use client";

import {
  Box,
  Typography,
  Slider,
  Rating,
} from "@mui/material";
import { useEffect, useState } from "react";

interface Props {
  products: any[];
  onFilterChange: (filters: any) => void;
}

export default function Filters({ products, onFilterChange }: Props) {
  const [priceRange, setPriceRange] = useState<number[]>([0, 1000]);
  const [rating, setRating] = useState<number | null>(0);

  // 🔥 Dynamic price range calculation
  useEffect(() => {
    if (products.length > 0) {
      const prices = products.map((p) => p.price);
      const min = Math.min(...prices);
      const max = Math.max(...prices);

      setPriceRange([min, max]);
      onFilterChange({ min, max, rating: 0 });
    }
  }, [products]);

  const handlePriceChange = (_: any, newValue: number[]) => {
    setPriceRange(newValue);
    onFilterChange({
      min: newValue[0],
      max: newValue[1],
      rating,
    });
  };

  const handleRatingChange = (_: any, newValue: number | null) => {
    setRating(newValue);
    onFilterChange({
      min: priceRange[0],
      max: priceRange[1],
      rating: newValue,
    });
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Filter
      </Typography>

      {/* Price Range */}
      <Typography gutterBottom>Price Range</Typography>
      <Slider
        value={priceRange}
        onChange={handlePriceChange}
        valueLabelDisplay="auto"
        min={priceRange[0]}
        max={priceRange[1]}
      />

      {/* Rating */}
      <Typography sx={{ mt: 3 }} gutterBottom>
        Rating
      </Typography>
      <Rating
        value={rating}
        onChange={handleRatingChange}
      />
    </Box>
  );
}