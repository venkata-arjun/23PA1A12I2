import { useEffect, useState } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");

  async function loadNotifications() {
    try {
      setLoading(true);
      setError("");

      const { notifications: data, total } = await fetchNotifications(
        page,
        10,
        filter,
      );

      setNotifications(data);
      setTotalPages(Math.ceil(total / 10) || 1);
    } catch (err) {
      console.error(err);
      setError("Unable to fetch notifications.");
    } finally {
      setLoading(false);
    }
  }

  // Reset to page 1 when filter changes
  useEffect(() => {
    setPage(1);
  }, [filter]);

  useEffect(() => {
    loadNotifications();
  }, [page, filter]);

  return {
    notifications,
    totalPages,
    loading,
    error,

    page,
    setPage,

    filter,
    setFilter,

    refreshNotifications: loadNotifications,
  };
}
