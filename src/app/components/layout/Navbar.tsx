"use client";

import { useState } from "react";
import {
    AppBar,
    Toolbar,
    Button,
    Box,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemText,
    useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useTheme } from "@mui/material/styles";
import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
    { label: "BRANDS", href: "/brands" },
    { label: "ABOUT US", href: "/about" },
    { label: "SERVICES", href: "/services" },
    { label: "SOLUTIONS", href: "/solutions" },
    { label: "RESOURCE HUB", href: "/resources" },
    { label: "SUPPORT", href: "/support" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

    return (
        <>
            <AppBar
                position="static"
                elevation={0}
                sx={{
                    backgroundColor: "#fff",
                    borderBottom: "3px solid #1a1a1a",
                }}
            >
                <Toolbar
                    sx={{
                        justifyContent: "space-between",
                        px: { xs: 2, md: 4 },
                        py: 1,
                        minHeight: { xs: 64, md: 72 },
                    }}
                >
                    {/* Logo */}
                    <Box
                        component={Link}
                        href="/"
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            textDecoration: "none",
                        }}
                    >
                        <Image
                            src="/logo.png"
                            alt="ORM Systems"
                            width={120}
                            height={45}
                            style={{ objectFit: "contain" }}
                            priority
                        />
                    </Box>

                    {/* Desktop Nav */}
                    {!isMobile && (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            {NAV_LINKS.map((link) => (
                                <Button
                                    key={link.label}
                                    component={Link}
                                    href={link.href}
                                    sx={{
                                        color: "#1a1a1a",
                                        fontSize: "0.8rem",
                                        fontWeight: 600,
                                        letterSpacing: "0.5px",
                                        textTransform: "uppercase",
                                        px: 1.5,
                                        py: 1,
                                        borderRadius: 0,
                                        whiteSpace: "nowrap",
                                        "&:hover": {
                                            backgroundColor: "transparent",
                                            color: "#555",
                                        },
                                    }}
                                >
                                    {link.label}
                                </Button>
                            ))}

                            {/* GET A QUOTE Button */}
                            <Button
                                component={Link}
                                href="/quote"
                                variant="contained"
                                sx={{
                                    backgroundColor: "#1a1a1a",
                                    color: "#fff",
                                    fontSize: "0.8rem",
                                    fontWeight: 600,
                                    letterSpacing: "0.5px",
                                    textTransform: "uppercase",
                                    px: 3,
                                    py: 1,
                                    ml: 1,
                                    borderRadius: "4px",
                                    whiteSpace: "nowrap",
                                    "&:hover": {
                                        backgroundColor: "#333",
                                    },
                                }}
                            >
                                GET A QUOTE
                            </Button>
                        </Box>
                    )}

                    {/* Mobile Hamburger */}
                    {isMobile && (
                        <IconButton
                            onClick={() => setOpen(true)}
                            sx={{ color: "#1a1a1a" }}
                        >
                            <MenuIcon />
                        </IconButton>
                    )}
                </Toolbar>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                PaperProps={{
                    sx: { width: 280, pt: 2 },
                }}
            >
                <Box sx={{ display: "flex", justifyContent: "flex-end", px: 2 }}>
                    <IconButton onClick={() => setOpen(false)}>
                        <CloseIcon />
                    </IconButton>
                </Box>
                <List sx={{ px: 1 }}>
                    {NAV_LINKS.map((link) => (
                        <ListItem
                            key={link.label}
                            component={Link}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            sx={{
                                py: 1.5,
                                "&:hover": { backgroundColor: "#f5f5f5" },
                            }}
                        >
                            <ListItemText
                                primary={link.label}
                                primaryTypographyProps={{
                                    fontSize: "0.85rem",
                                    fontWeight: 600,
                                    letterSpacing: "0.5px",
                                    color: "#1a1a1a",
                                }}
                            />
                        </ListItem>
                    ))}

                    {/* GET A QUOTE in Drawer */}
                    <ListItem sx={{ mt: 2 }}>
                        <Button
                            component={Link}
                            href="/quote"
                            variant="contained"
                            fullWidth
                            onClick={() => setOpen(false)}
                            sx={{
                                backgroundColor: "#1a1a1a",
                                color: "#fff",
                                fontSize: "0.85rem",
                                fontWeight: 600,
                                letterSpacing: "0.5px",
                                textTransform: "uppercase",
                                py: 1.2,
                                borderRadius: "4px",
                                "&:hover": {
                                    backgroundColor: "#333",
                                },
                            }}
                        >
                            GET A QUOTE
                        </Button>
                    </ListItem>
                </List>
            </Drawer>
        </>
    );
}