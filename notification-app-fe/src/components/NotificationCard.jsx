import { Card, CardContent, Chip, Stack, Typography } from "@mui/material";

export default function NotificationCard({ notification }) {
  const getColor = (type) => {
    switch (type) {
      case "Placement":
        return "success";
      case "Result":
        return "primary";
      case "Event":
        return "warning";
      default:
        return "default";
    }
  };

  const formattedDate = notification?.Timestamp
    ? new Date(notification.Timestamp).toLocaleString()
    : "N/A";

  return (
    <Card
      variant="outlined"
      sx={{
        mb: 2,
        transition: "0.2s",
        "&:hover": { boxShadow: 3 },
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Chip
            label={notification?.Type || "Unknown"}
            color={getColor(notification?.Type)}
          />
          <Typography variant="caption" color="text.secondary">
            {formattedDate}
          </Typography>
        </Stack>

        <Typography variant="h6">
          {notification?.Message || "No Message"}
        </Typography>
      </CardContent>
    </Card>
  );
}
