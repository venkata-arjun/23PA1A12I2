import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

export default function NotificationFilter({ value, onChange }) {
  return (
    <FormControl fullWidth sx={{ mb: 3 }}>
      <InputLabel id="notification-type-label">Notification Type</InputLabel>

      <Select
        labelId="notification-type-label"
        id="notification-type-select"
        value={value}
        label="Notification Type"
        onChange={(event) => onChange(event.target.value)}
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Placement">Placement</MenuItem>
        <MenuItem value="Result">Result</MenuItem>
        <MenuItem value="Event">Event</MenuItem>
      </Select>
    </FormControl>
  );
}
