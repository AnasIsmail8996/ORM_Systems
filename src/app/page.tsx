"use client";

import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
} from "@mui/material";
import Link from "next/link";
import { getCategories, getProductsByCategory } from "@/services/api";

export default function Home() {
  const [categories, setCategories] = useState<string[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const catRes = await getCategories();
        setCategories(catRes.data);

        // Fetch products from all categories
        const allProducts = await Promise.all(
          catRes.data.map((cat: string) =>
            getProductsByCategory(cat).then((res) => res.data)
          )
        );
        setProducts(allProducts.flat());
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <Box textAlign="center" mt={8}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          minHeight: { xs: 400, sm: 480, md: 560 },
          display: "flex",
          alignItems: "center",
          backgroundImage: `url('/hero_section_image.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.45)",
          },
        }}
      >
        <Container
          sx={{
            position: "relative",
            zIndex: 1,
            py: { xs: 6, md: 10 },
            display: "flex",
            justifyContent: { xs: "center", md: "flex-end" },
          }}
        >
          <Box
            sx={{
              maxWidth: { xs: "100%", md: 580 },
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: "rgba(255,255,255,0.8)",
                fontStyle: "italic",
                letterSpacing: 1,
                mb: 1.5,
                fontSize: { xs: "0.8rem", md: "0.9rem" },
              }}
            >
              Data Center Transformation
            </Typography>

            <Typography
              variant="h2"
              sx={{
                color: "#fff",
                fontWeight: 800,
                lineHeight: 1.15,
                fontSize: { xs: "2rem", sm: "2.6rem", md: "3.2rem" },
                mb: 2.5,
              }}
            >
              Revolutionizing Your Data Center Infrastructure
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.85)",
                fontSize: { xs: "0.9rem", md: "1rem" },
                lineHeight: 1.7,
                mb: 4,
                maxWidth: 520,
                mx: { xs: "auto", md: 0 },
              }}
            >
              Transform outdated systems into scalable, future-ready
              infrastructures with advanced solutions to boost efficiency,
              reliability, and security.
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                justifyContent: { xs: "center", md: "flex-start" },
              }}
            >
              <Button
                variant="contained"
                component={Link}
                href="/quote"
                sx={{
                  backgroundColor: "#fff",
                  color: "#1a1a1a",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  px: 3.5,
                  py: 1.3,
                  borderRadius: "4px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#e0e0e0",
                  },
                }}
              >
                Talk to an expert
              </Button>
              <Button
                variant="text"
                component={Link}
                href="/quote"
                sx={{
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  px: 3,
                  py: 1.3,
                  textTransform: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.5)",
                  borderRadius: 0,
                  "&:hover": {
                    backgroundColor: "transparent",
                    borderBottomColor: "#fff",
                  },
                }}
              >
                Get an instant quote
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Industry Section */}
      <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: "#fafafa" }}>
        <Container>
          <Typography
            variant="h4"
            sx={{
              textAlign: "center",
              fontWeight: 400,
              letterSpacing: 2,
              textTransform: "uppercase",
              mb: { xs: 4, md: 6 },
              fontSize: { xs: "1.3rem", sm: "1.6rem", md: "2rem" },
              color: "#1a1a1a",
            }}
          >
            Cutting-Edge Solutions for Industry Leaders
          </Typography>

          <Grid container spacing={4}>
            {/* Card 1 */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  backgroundColor: "#fff",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: 220,
                    overflow: "hidden",
                  }}
                >
                  <Box
                    component="img"
                    src="/indutry_1.png"
                    alt="Innovating for Sustainability"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
                <Box sx={{ p: 3, flexGrow: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, mb: 1.5, color: "#1a1a1a" }}
                  >
                    Innovating for Sustainability
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#666", lineHeight: 1.7, mb: 2.5 }}
                  >
                    Delivering seamless connectivity, enhanced security, and
                    high performance.
                  </Typography>
                  <Button
                    component={Link}
                    href="/services"
                    sx={{
                      color: "#1E88E5",
                      fontWeight: 600,
                      textTransform: "none",
                      p: 0,
                      fontSize: "0.9rem",
                      "&:hover": {
                        backgroundColor: "transparent",
                        textDecoration: "underline",
                      },
                    }}
                    endIcon={
                      <span style={{ fontSize: "1rem" }}>&rsaquo;</span>
                    }
                  >
                    Read More
                  </Button>
                </Box>
              </Box>
            </Grid>

            {/* Card 2 */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  backgroundColor: "#fff",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: 220,
                    overflow: "hidden",
                  }}
                >
                  <Box
                    component="img"
                    src="/indutry_2.png"
                    alt="Powering Inclusive Communities"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
                <Box sx={{ p: 3, flexGrow: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, mb: 1.5, color: "#1a1a1a" }}
                  >
                    Powering Inclusive Communities
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#666", lineHeight: 1.7, mb: 2.5 }}
                  >
                    Delivering seamless connectivity, enhanced security, and
                    high performance for robust and scalable networks.
                    Delivering seamless connectivity, enhanced security, and
                    high performance.
                  </Typography>
                  <Button
                    component={Link}
                    href="/services"
                    sx={{
                      color: "#1E88E5",
                      fontWeight: 600,
                      textTransform: "none",
                      p: 0,
                      fontSize: "0.9rem",
                      "&:hover": {
                        backgroundColor: "transparent",
                        textDecoration: "underline",
                      },
                    }}
                    endIcon={
                      <span style={{ fontSize: "1rem" }}>&rsaquo;</span>
                    }
                  >
                    Explore More
                  </Button>
                </Box>
              </Box>
            </Grid>

            {/* Card 3 */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  backgroundColor: "#fff",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: 220,
                    overflow: "hidden",
                  }}
                >
                  <Box
                    component="img"
                    src="/indutry_3.png"
                    alt="Leading Innovation"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
                <Box sx={{ p: 3, flexGrow: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, mb: 1.5, color: "#1a1a1a" }}
                  >
                    Leading Innovation
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#666", lineHeight: 1.7, mb: 2.5 }}
                  >
                    Delivering seamless connectivity, enhanced security, and
                    high performance for robust and scalable networks.
                  </Typography>
                  <Button
                    component={Link}
                    href="/services"
                    sx={{
                      color: "#1E88E5",
                      fontWeight: 600,
                      textTransform: "none",
                      p: 0,
                      fontSize: "0.9rem",
                      "&:hover": {
                        backgroundColor: "transparent",
                        textDecoration: "underline",
                      },
                    }}
                    endIcon={
                      <span style={{ fontSize: "1rem" }}>&rsaquo;</span>
                    }
                  >
                    Explore More
                  </Button>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Portfolio Section */}
      <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: "#fff" }}>
        <Container>
          {/* Title with watermark */}
          <Box sx={{ position: "relative", mb: { xs: 3, md: 5 } }}>
            <Typography
              sx={{
                position: "absolute",
                top: { xs: -10, md: -20 },
                left: 0,
                fontSize: { xs: "3rem", sm: "4rem", md: "5.5rem" },
                fontWeight: 900,
                color: "rgba(0,0,0,0.04)",
                lineHeight: 1,
                userSelect: "none",
                pointerEvents: "none",
              }}
            >
              Portfolio
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                color: "#1a1a1a",
                position: "relative",
                zIndex: 1,
                pt: { xs: 2, md: 3 },
                fontSize: { xs: "1.2rem", md: "1.5rem" },
              }}
            >
              My Awesome Portfolio
            </Typography>
          </Box>

          {/* Row 1: 3 images — small | large | small */}
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid size={{ xs: 12, sm: 4, md: 3 }}>
              <Box
                component="img"
                src="/my_Awesome_portFolio_1.png"
                alt="Portfolio 1"
                sx={{
                  width: "100%",
                  height: { xs: 200, md: 260 },
                  objectFit: "cover",
                  borderRadius: 2,
                  display: "block",
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 8, md: 6 }}>
              <Box
                component="img"
                src="/my_Awesome_portFolio_2.png"
                alt="Portfolio 2"
                sx={{
                  width: "100%",
                  height: { xs: 200, md: 260 },
                  objectFit: "cover",
                  borderRadius: 2,
                  display: "block",
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 3 }}>
              <Box
                component="img"
                src="/my_Awesome_portFolio_3.png"
                alt="Portfolio 3"
                sx={{
                  width: "100%",
                  height: { xs: 200, md: 260 },
                  objectFit: "cover",
                  borderRadius: 2,
                  display: "block",
                }}
              />
            </Grid>
          </Grid>

          {/* Row 2: 2 images — large | small */}
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Box
                component="img"
                src="/my_Awesome_portFolio_4.png"
                alt="Portfolio 4"
                sx={{
                  width: "100%",
                  height: { xs: 220, md: 280 },
                  objectFit: "cover",
                  borderRadius: 2,
                  display: "block",
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                component="img"
                src="/my_Awesome_portFolio_5.png"
                alt="Portfolio 5"
                sx={{
                  width: "100%",
                  height: { xs: 220, md: 280 },
                  objectFit: "cover",
                  borderRadius: 2,
                  display: "block",
                }}
              />
            </Grid>
          </Grid>

          {/* Row 3: 3 equal images */}
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <Box
                component="img"
                src="/my_Awesome_portFolio_6.png"
                alt="Portfolio 6"
                sx={{
                  width: "100%",
                  height: { xs: 200, md: 240 },
                  objectFit: "cover",
                  borderRadius: 2,
                  display: "block",
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <Box
                component="img"
                src="/my_Awesome_portFolio_2.png"
                alt="Portfolio 7"
                sx={{
                  width: "100%",
                  height: { xs: 200, md: 240 },
                  objectFit: "cover",
                  borderRadius: 2,
                  display: "block",
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <Box
                component="img"
                src="/my_Awesome_portFolio_3.png"
                alt="Portfolio 8"
                sx={{
                  width: "100%",
                  height: { xs: 200, md: 240 },
                  objectFit: "cover",
                  borderRadius: 2,
                  display: "block",
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container sx={{ py: 6 }}>

        {/* Categories */}
        <Box sx={{ mb: 5 }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Shop by Category
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mt: 2 }}>
            {categories.map((cat) => (
              <Chip
                key={cat}
                label={cat.charAt(0).toUpperCase() + cat.slice(1)}
                component={Link}
                href={`/category/${cat}`}
                clickable
                variant="outlined"
                sx={{
                  fontSize: "0.9rem",
                  px: 1,
                  py: 2.5,
                  borderColor: "#1a1a1a",
                  color: "#1a1a1a",
                  "&:hover": {
                    backgroundColor: "#1a1a1a",
                    color: "#fff",
                  },
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Products Grid */}
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Featured Products
        </Typography>
        <Grid container spacing={3} sx={{ mt: 1 }}>
          {products.slice(0, 8).map((product) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={product.id}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  "&:hover": { boxShadow: 6 },
                  transition: "box-shadow 0.3s",
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={product.image}
                  sx={{ objectFit: "contain", p: 2 }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    {product.title.length > 45
                      ? product.title.substring(0, 45) + "..."
                      : product.title}
                  </Typography>
                  <Typography variant="h6" fontWeight="bold">
                    ${product.price}
                  </Typography>
                </CardContent>
                <Box sx={{ p: 2, pt: 0 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    component={Link}
                    href={`/product/${product.id}`}
                    sx={{
                      backgroundColor: "#1a1a1a",
                      "&:hover": { backgroundColor: "#333" },
                    }}
                  >
                    View Details
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}