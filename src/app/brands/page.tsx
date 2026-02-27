import { Container, Typography, Box } from "@mui/material";

export default function BrandsPage() {
    return (
        <Container sx={{ py: 6 }}>
            <Box textAlign="center">
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                    Our Brands
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Discover the trusted brands we partner with to deliver world-class
                    data center and IT infrastructure solutions.
                </Typography>
            </Box>
        </Container>
    );
}
