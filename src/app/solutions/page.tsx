import { Container, Typography, Box } from "@mui/material";

export default function SolutionsPage() {
    return (
        <Container sx={{ py: 6 }}>
            <Box textAlign="center">
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                    Solutions
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Explore our comprehensive range of solutions designed to address the
                    most demanding data center and enterprise challenges.
                </Typography>
            </Box>
        </Container>
    );
}
