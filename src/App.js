import { useState } from "react";
import FetchForm from "./components/FetchForm";
import Header from "./components/Header";
import MangaList from "./components/MangaList";
import MangaStats from "./components/MangaStats";
import Panel from "./components/Panel";
import SortControls from "./components/SortControls";
import StatusDisplay from "./components/StatusDisplay";
import { ALL_STATUSES } from "./constants/malStatus";
import useMangaData from "./hooks/useMangaData";
import useMangaStatistics from "./hooks/useMangaStatistics";
import useSortableData from "./hooks/useSortableData";

function App() {
  const [username, setUsername] = useState(process.env.REACT_APP_MAL_USERNAME ?? "");
  const [listStatus, setListStatus] = useState(ALL_STATUSES);

  const { mangaData, status, isLoading, loadMangaList } = useMangaData();
  const { sortedData, sortBy, sortOrder, handleSort, resetSort } = useSortableData(mangaData);
  const stats = useMangaStatistics(mangaData);

  const handleFetch = () => {
    resetSort();
    loadMangaList(username.trim(), listStatus);
  };

  return (
    <div className="mx-auto flex min-h-screen gap-4 bg-gray-100 px-4 py-10 text-gray-900 dark:bg-gray-800 dark:text-red-200">
      <Panel>
        <Header />
        <StatusDisplay status={status} />
        <FetchForm
          username={username}
          onUsernameChange={setUsername}
          listStatus={listStatus}
          onListStatusChange={setListStatus}
          isLoading={isLoading}
          onSubmit={handleFetch}
        />
        <MangaStats stats={stats} mangaList={mangaData} isLoading={isLoading} />
      </Panel>

      <Panel>
        {mangaData.length > 0 && (
          <SortControls sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
        )}
        <MangaList mangas={sortedData} isLoading={isLoading} />
      </Panel>
    </div>
  );
}

export default App;
