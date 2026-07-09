import { useContext, useState } from "react";
import AnimeRow from "../components/anime/AnimeRow";
import { watchListContext } from "../components/WatchlistContext";
import WatchListSearch from "../components/WatchListSearch";
import watchListFilterSearch from "../components/WatchListSearchFilter";
import { useParams } from "react-router-dom";

function WatchList() {
  const { lists } = useContext(watchListContext);
  const [watchlistQuerry, setWatchlistQuerry] = useState("");
  const { watchListKey } = useParams();

  const currentWatchList = lists[watchListKey]?.data || [];
  return (
    <div className="listPadding">
      <WatchListSearch
        watchlistQuerry={watchlistQuerry}
        setWatchListQuerry={setWatchlistQuerry}
        currentWatchList={watchListKey}
      />
      {currentWatchList && currentWatchList.length > 0 && (
        <AnimeRow
          rowNameDetails={{ status: false }}
          animeRowToRender={
            watchlistQuerry
              ? watchListFilterSearch(currentWatchList, watchlistQuerry)
              : currentWatchList
          }
        />
      )}
    </div>
  );
}
export default WatchList;
