"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams } from "next/navigation";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  CardMedia,
  Button,
  Box,
} from "@mui/material";
import { getProductsByCategory } from "@/services/api";
import Filters from "../../components/category/Filters";
import Link from "next/link";

export default function CategoryPage() {
  const { category } = useParams();

  const [products, setProducts] = useState<any[]>([]);
  const [visibleCount, setVisibleCount] = useState(4);
  const [filters, setFilters] = useState({
    min: 0,
    max: 1000,
    rating: 0,
  });

  useEffect(() => {
    async function fetchProducts() {
      const res = await getProductsByCategory(category as string);
      setProducts(res.data);
    }

    if (category) fetchProducts();
  }, [category]);

  // 🔥 Filtering Logic (Optimized)
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      return (
        p.price >= filters.min &&
        p.price <= filters.max &&
        p.rating.rate >= (filters.rating || 0)
      );
    });
  }, [products, filters]);

  return (
    <Container sx={{ py: 5 }}>
      <Grid container spacing={3}>

        {/* Sidebar */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Filters
            products={products}
            onFilterChange={setFilters}
          />
        </Grid>

        {/* Products */}
        <Grid size={{ xs: 12, md: 9 }}>
          <Grid container spacing={3}>
            {filteredProducts
              .slice(0, visibleCount)
              .map((product) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
                  <Card>
                    <CardMedia
                      component="img"
                      height="200"
                      image={product.image}
                      sx={{ objectFit: "contain", p: 2 }}
                    />
                    <CardContent>
                      <Typography variant="body1">
                        {product.title.substring(0, 40)}...
                      </Typography>

                      <Typography variant="h6">
                        ${product.price}
                      </Typography>

                      <Button
                        fullWidth
                        variant="contained"
                        component={Link}
                        href={`/product/${product.id}`}
                        sx={{ mt: 2 }}
                      >
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
          </Grid>

          {visibleCount < filteredProducts.length && (
            <Button
              variant="outlined"
              sx={{ mt: 4 }}
              onClick={() =>
                setVisibleCount(filteredProducts.length)
              }
            >
              Load More
            </Button>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}