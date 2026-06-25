import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Divider,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";

import NotificationCard from "../components/NotificationCard";
import NotificationFilter from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";
import { getPriorityNotifications } from "../utils/priority";

export default function NotificationsPage() {
  const {
    notifications,
    totalPages,
    loading,
    error,
    page,
    setPage,
    filter,
    setFilter,
  } = useNotifications();

  // Step 1 - Remove duplicate notifications shown under "All Notifications"
  const priorityNotifications = getPriorityNotifications(notifications);

  const remainingNotifications = notifications.filter(
    (notification) =>
      !priorityNotifications.some(
        (priority) => priority.ID === notification.ID,
      ),
  );

  const handleFilterChange = (value) => {
    setFilter(value);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  // Step 6 - Better loading UI
  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          mt: 5,
        }}
      >
        <CircularProgress />
        <Typography mt={2}>Loading Notifications...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Step 2 - Better heading */}
      <Typography variant="h4" align="center" gutterBottom>
        Campus Notifications
      </Typography>

      {/* Step 3 - Show total notification count */}
      <Typography
        variant="body2"
        color="text.secondary"
        align="center"
        sx={{ mb: 3 }}
      >
        Total Notifications : {notifications.length}
      </Typography>

      <NotificationFilter value={filter} onChange={handleFilterChange} />

      {/* Priority Notifications */}
      <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>
        Priority Notifications
      </Typography>

      {priorityNotifications.length === 0 ? (
        <Typography align="center">No Priority Notifications</Typography>
      ) : (
        <Stack spacing={2}>
          {priorityNotifications.map((notification) => (
            <NotificationCard
              key={`priority-${notification.ID}`}
              notification={notification}
            />
          ))}
        </Stack>
      )}

      <Divider sx={{ my: 4 }} />

      {/* Step 1 - All Notifications now uses remainingNotifications (no duplicates) */}
      <Typography variant="h5" sx={{ mb: 2 }}>
        All Notifications
      </Typography>

      {remainingNotifications.length === 0 ? (
        <Typography align="center">No Notifications Found</Typography>
      ) : (
        <Stack spacing={2}>
          {remainingNotifications.map((notification) => (
            <NotificationCard
              key={notification.ID}
              notification={notification}
            />
          ))}
        </Stack>
      )}

      {/* Step 4 - Correct pagination count (total pages, not hardcoded 10) */}
      <Box display="flex" justifyContent="center" mt={4}>
        <Pagination
          page={page}
          count={totalPages}
          color="primary"
          onChange={handlePageChange}
        />
      </Box>
    </Container>
  );
}
