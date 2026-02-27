"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  Container,
  Grid,
  Typography,
  Rating,
  CircularProgress,
  Box,
  Chip,
  Button,
  Divider,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Link from "next/link";
import { getProductById } from "@/services/api";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await getProductById(id as string);
        setProduct(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchProduct();
  }, [id]);

  if (loading)
    return (
      <Box textAlign="center" mt={8}>
        <CircularProgress />
      </Box>
    );

  if (!product)
    return (
      <Container sx={{ py: 6, textAlign: "center" }}>
        <Typography variant="h5">Product Not Found</Typography>
      </Container>
    );

  return (
    <Container sx={{ py: { xs: 3, md: 6 }, maxWidth: "lg" }}>
      {/* Back Button */}
      <Button
        component={Link}
        href="/"
        startIcon={<ArrowBackIcon />}
        sx={{
          mb: 3,
          color: "#555",
          textTransform: "none",
          fontWeight: 600,
          "&:hover": { backgroundColor: "transparent", color: "#1a1a1a" },
        }}
      >
        Back to Products
      </Button>

      <Grid container spacing={{ xs: 3, md: 6 }}>
        {/* Image */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              backgroundColor: "#fafafa",
              borderRadius: 3,
              p: { xs: 3, md: 5 },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: { xs: 280, sm: 350, md: 450 },
            }}
          >
            <Box
              component="img"
              src={product.image}
              alt={product.title}
              sx={{
                maxWidth: "100%",
                maxHeight: { xs: 250, sm: 320, md: 400 },
                objectFit: "contain",
              }}
            />
          </Box>
        </Grid>

        {/* Details */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              height: "100%",
              justifyContent: { md: "center" },
            }}
          >
            {/* Category */}
            <Chip
              label={product.category?.charAt(0).toUpperCase() + product.category?.slice(1)}
              variant="outlined"
              size="small"
              sx={{
                alignSelf: "flex-start",
                mb: 2,
                borderColor: "#1a1a1a",
                color: "#1a1a1a",
                fontWeight: 600,
                fontSize: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            />

            {/* Title */}
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                mb: 2,
                fontSize: { xs: "1.4rem", sm: "1.7rem", md: "2rem" },
                lineHeight: 1.3,
              }}
            >
              {product.title}
            </Typography>

            {/* Rating */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <Rating
                value={product.rating?.rate}
                precision={0.1}
                readOnly
                size="medium"
              />
              <Typography variant="body2" color="text.secondary">
                ({product.rating?.count} reviews)
              </Typography>
            </Box>

            {/* Price */}
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: "#1a1a1a",
                mb: 2,
                fontSize: { xs: "1.5rem", md: "2rem" },
              }}
            >
              ${product.price}
            </Typography>

            <Divider sx={{ my: 2 }} />

            {/* Description */}
            <Typography
              variant="body1"
              sx={{
                color: "#555",
                lineHeight: 1.8,
                mb: 3,
                fontSize: { xs: "0.9rem", md: "1rem" },
              }}
            >
              {product.description}
            </Typography>

            {/* Action Buttons */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                mt: "auto",
              }}
            >
              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCartIcon />}
                sx={{
                  backgroundColor: "#1a1a1a",
                  color: "#fff",
                  fontWeight: 700,
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  fontSize: "0.95rem",
                  borderRadius: "8px",
                  "&:hover": { backgroundColor: "#333" },
                }}
              >
                Add to Cart
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: "#1a1a1a",
                  color: "#1a1a1a",
                  fontWeight: 700,
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  fontSize: "0.95rem",
                  borderRadius: "8px",
                  "&:hover": {
                    borderColor: "#1a1a1a",
                    backgroundColor: "rgba(26,26,26,0.05)",
                  },
                }}
              >
                Buy Now
              </Button>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}