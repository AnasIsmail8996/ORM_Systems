import { Container, Typography, Box } from "@mui/material";

export default function ResourceHubPage() {
    return (
        <Container sx={{ py: 6 }}>
            <Box textAlign="center">
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                    Resource Hub
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Access whitepapers, case studies, product guides, and more to help you
                    make informed decisions for your infrastructure needs.
                </Typography>
            </Box>
        </Container>
    );
}
