import { Container, Typography, Box } from "@mui/material";

export default function AboutPage() {
    return (
        <Container sx={{ py: 6 }}>
            <Box textAlign="center">
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                    About Us
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    ORM Systems is a leading provider of innovative IT infrastructure and
                    data center solutions, committed to helping businesses scale
                    efficiently.
                </Typography>
            </Box>
        </Container>
    );
}
