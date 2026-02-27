import { Container, Typography, Box } from "@mui/material";

export default function SupportPage() {
    return (
        <Container sx={{ py: 6 }}>
            <Box textAlign="center">
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                    Support
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Need help? Our dedicated support team is here to assist you with
                    technical issues, product inquiries, and more.
                </Typography>
            </Box>
        </Container>
    );
}
