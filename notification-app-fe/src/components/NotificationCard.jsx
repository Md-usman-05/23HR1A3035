import {
    Card,
    CardContent,
    Typography,
    Chip
} from "@mui/material";

export default function NotificationCard({ notification }) {

    const getColor = (type) => {
        switch (type) {
            case "Placement":
                return "success";
            case "Result":
                return "warning";
            default:
                return "primary";
        }
    };

    return (
        <Card sx={{ mb: 2, borderRadius: 3, boxShadow: 3 }}>
            <CardContent>

                <Chip
                    label={notification.Type}
                    color={getColor(notification.Type)}
                    sx={{ mb: 2 }}
                />

                <Typography variant="h6">
                    {notification.Message}
                </Typography>

                <Typography color="text.secondary">
                    {notification.Timestamp}
                </Typography>

            </CardContent>
        </Card>
    );
}