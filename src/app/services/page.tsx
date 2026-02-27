"use client";

import { useEffect, useState, useMemo } from "react";
import {
    Container,
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Button,
    CircularProgress,
    TextField,
    InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Link from "next/link";
import { getAllProducts } from "@/services/api";
import { useDebounce } from "@/hooks/useDebounce";

export default function ServicesPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const debouncedSearch = useDebounce(searchQuery, 400);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const res = await getAllProducts();
                setProducts(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, []);

    const filteredProducts = useMemo(() => {
        if (!debouncedSearch.trim()) return products;
        const q = debouncedSearch.toLowerCase();
        return products.filter(
            (p) =>
                p.title.toLowerCase().includes(q) ||
                p.category?.toLowerCase().includes(q) ||
                p.description?.toLowerCase().includes(q)
        );
    }, [products, debouncedSearch]);

    if (loading) {
        return (
            <Box textAlign="center" mt={8}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container sx={{ py: 6 }}>
            {/* Header */}
            <Box textAlign="center" sx={{ mb: 5 }}>
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                    Our Services
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    From consulting to deployment, we offer end-to-end services to
                    optimize your IT infrastructure and maximize performance.
                </Typography>
            </Box>

            {/* Search Bar */}
            <Box sx={{ mb: 4, maxWidth: 500, mx: "auto" }}>
                <TextField
                    fullWidth
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ color: "#999" }} />
                                </InputAdornment>
                            ),
                        },
                    }}
                    sx={{
                        "& .MuiOutlinedInput-root": {
                            borderRadius: "12px",
                            backgroundColor: "#fafafa",
                            "&:hover fieldset": { borderColor: "#1a1a1a" },
                            "&.Mui-focused fieldset": { borderColor: "#1a1a1a" },
                        },
                    }}
                />
            </Box>

            {/* All Products */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography variant="h5" fontWeight="bold">
                    All Products
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
                </Typography>
            </Box>

            {filteredProducts.length === 0 ? (
                <Box textAlign="center" py={6}>
                    <Typography variant="h6" color="text.secondary">
                        No products found for &quot;{debouncedSearch}&quot;
                    </Typography>
                </Box>
            ) : (
                <Grid container spacing={3} sx={{ mt: 1 }}>
                    {filteredProducts.map((product) => (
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
            )}
        </Container>
    );
}
