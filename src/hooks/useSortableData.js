import { useCallback, useMemo, useState } from "react";
import { sortData } from "../utils/sortData";

const useSortableData = (data) => {
  const [sortBy, setSortBy] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  // Clicking the active key flips the order; a new key starts ascending.
  const handleSort = (key) => {
    if (key === sortBy) {
      setSortOrder((order) => (order === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(key);
      setSortOrder("asc");
    }
  };

  const resetSort = useCallback(() => {
    setSortBy(null);
    setSortOrder("asc");
  }, []);

  const sortedData = useMemo(
    () => (sortBy ? sortData(data, sortBy, sortOrder) : data),
    [data, sortBy, sortOrder],
  );

  return { sortedData, sortBy, sortOrder, handleSort, resetSort };
};

export default useSortableData;
