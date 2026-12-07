import { useState } from "react";
import CountSummary from "./CountSummary";
import PopUp from "./PopUp";

const emptyText = (isLoading, what) =>
  isLoading
    ? `Calculating ${what} summary...`
    : `No ${what} data available yet. Fetch manga list first.`;

const MangaStats = ({ stats, mangaList, isLoading }) => {
  const [selectedStatus, setSelectedStatus] = useState(null);

  return (
    <>
      <CountSummary
        title="User Status Summary"
        counts={stats.userStatusCounts}
        emptyText={emptyText(isLoading, "status")}
        onItemClick={setSelectedStatus}
      />
      <CountSummary
        title="Publishing Status Summary"
        counts={stats.publishingStatusCounts}
        emptyText={emptyText(isLoading, "publishing")}
      />
      <CountSummary
        title="Genre Summary"
        counts={stats.genreCounts}
        emptyText={emptyText(isLoading, "genre")}
        sortAlphabetically
      />

      {selectedStatus && (
        <PopUp title={selectedStatus} onClose={() => setSelectedStatus(null)}>
          <ul className="list-inside list-disc space-y-1">
            {mangaList
              .filter((manga) => manga.userStatus === selectedStatus)
              .map((manga) => (
                <li key={manga.id}>{manga.title}</li>
              ))}
          </ul>
        </PopUp>
      )}
    </>
  );
};

export default MangaStats;
