import {
  Box,
  Container,
  Typography,
  IconButton,
  Divider,
} from "@mui/material";
import Link from "next/link";
import Image from "next/image";
import PhoneIcon from "@mui/icons-material/Phone";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/resources" },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#0a0a0a",
        color: "#fff",
        mt: 0,
      }}
    >
      <Container sx={{ py: { xs: 4, md: 5 } }}>
        {/* Logo */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 2.5,
          }}
        >
          <Image
            src="/logo.png"
            alt="ORM Systems"
            width={130}
            height={48}
            style={{ objectFit: "contain", filter: "brightness(0) invert(1)" }}
          />
        </Box>

        {/* Description */}
        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            color: "rgba(255,255,255,0.6)",
            maxWidth: 600,
            mx: "auto",
            mb: 3,
            lineHeight: 1.7,
            fontSize: "0.82rem",
          }}
        >
          Maecenas et vestibulum dolor. Proin orci mauris, fermentum quis turpis
          non, consectetur pretium dui. Duis congue sollicitudin metus, a
          volutpat odio accumsan eget.
        </Typography>

        {/* Phone + Links + Email row */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 2, md: 0 },
            mb: 3,
          }}
        >
          {/* Phone */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <PhoneIcon sx={{ fontSize: 18, color: "rgba(255,255,255,0.7)" }} />
            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.8)", fontSize: "0.85rem" }}
            >
              000-000-000
            </Typography>
          </Box>

          {/* Nav Links */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 2, md: 3 },
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {FOOTER_LINKS.map((link) => (
              <Typography
                key={link.label}
                component={Link}
                href={link.href}
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.8)",
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  "&:hover": { color: "#fff" },
                }}
              >
                {link.label}
              </Typography>
            ))}
          </Box>

          {/* Email */}
          <Typography
            component="a"
            href="mailto:info@ifogroup.com"
            variant="body2"
            sx={{
              color: "rgba(255,255,255,0.8)",
              textDecoration: "none",
              fontSize: "0.85rem",
              "&:hover": { color: "#fff" },
            }}
          >
            info@ifogroup.com
          </Typography>
        </Box>

        {/* Divider */}
        <Divider sx={{ borderColor: "rgba(255,255,255,0.12)", mb: 2.5 }} />

        {/* Bottom row: Copyright + Social icons */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 2, md: 0 },
          }}
        >
          <Typography
            variant="body2"
            sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.78rem" }}
          >
            Copyright © 2023 Ifo Group Safety, Risk & Fire Consultants. All
            Rights Reserved.
          </Typography>

          {/* Social Icons */}
          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton
              component="a"
              href="#"
              size="small"
              sx={{
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "4px",
                color: "rgba(255,255,255,0.7)",
                width: 32,
                height: 32,
                "&:hover": {
                  borderColor: "#fff",
                  color: "#fff",
                },
              }}
            >
              <FacebookIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton
              component="a"
              href="#"
              size="small"
              sx={{
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "4px",
                color: "rgba(255,255,255,0.7)",
                width: 32,
                height: 32,
                "&:hover": {
                  borderColor: "#fff",
                  color: "#fff",
                },
              }}
            >
              <TwitterIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton
              component="a"
              href="#"
              size="small"
              sx={{
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "4px",
                color: "rgba(255,255,255,0.7)",
                width: 32,
                height: 32,
                "&:hover": {
                  borderColor: "#fff",
                  color: "#fff",
                },
              }}
            >
              <LinkedInIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        </Box>
      </Container>

      {/* Blue accent line at bottom */}
      <Box sx={{ height: 3, backgroundColor: "#1E88E5" }} />
    </Box>
  );
}