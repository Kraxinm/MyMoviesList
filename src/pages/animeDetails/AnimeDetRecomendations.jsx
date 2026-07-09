import { useState } from "react";
import AnimeRow from "../../components/anime/AnimeRow";
import useVerticalToHorizontal from "../../components/hooks/useVerticalToHorizontal";

function AnimeDetRecomendations({ animeRecomendations }) {
  const [ovrRowEl, setOvrRow] = useState(null);

  const mappedRecomendations = animeRecomendations?.nodes
    .filter((item) => item.mediaRecommendation)
    .map((item) => {
      return item.mediaRecommendation;
    });
  useVerticalToHorizontal({ elementRef: ovrRowEl });

  return (
    <div>
      {mappedRecomendations.length > 0 && (
        <>
          <h4 className="animeTitle">RECCOMENDATIONS</h4>
          <AnimeRow
            animeRowToRender={mappedRecomendations}
            rowNameDetails={{ status: false }}
            isRecomendation={true}
            rowEl={setOvrRow}
          />
        </>
      )}
    </div>
  );
}
export default AnimeDetRecomendations;
