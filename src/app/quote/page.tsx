import { Container, Typography, Box } from "@mui/material";

export default function QuotePage() {
    return (
        <Container sx={{ py: 6 }}>
            <Box textAlign="center">
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                    Get a Quote
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Ready to upgrade your infrastructure? Contact us for a customized
                    quote tailored to your business requirements.
                </Typography>
            </Box>
        </Container>
    );
}
