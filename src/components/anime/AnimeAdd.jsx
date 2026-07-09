import { AnimatePresence, motion } from "motion/react";
import { useContext, useRef, useState } from "react";
import { watchListContext } from "../WatchlistContext";
import {
  IoPlayCircle,
  IoCheckmarkCircleSharp,
  IoHeartCircle,
  IoAddCircle,
  IoListCircleSharp,
} from "react-icons/io5";
import "../../assets/css/animeAdd.css";
import { IsMobileContext } from "../../App";
function AnimeAdd({ animeOvrOrno, showAdd, animeToRender }) {
  const [showAddDetails, setShowAddDetails] = useState(false);
  const { isMobile, addNotification, setAddNotification } =
    useContext(IsMobileContext);
  const notificationRef = useRef(null);

  const { lists, updateList, notificationKey } = useContext(watchListContext);
  const [addItems, setAddItems] = useState([
    {
      item: "watching",

      icon: IoPlayCircle,
    },
    {
      item: "planToWatch",

      icon: IoListCircleSharp,
    },
    {
      item: "completed",

      icon: IoCheckmarkCircleSharp,
    },
    {
      item: "favourites",

      icon: IoHeartCircle,
    },
  ]);
  function handleAdd(item, index) {
    let currentItems;

    if (lists[item.item]) {
      currentItems = lists[item.item].data;
    }

    let doesCurrentItemExists = false;

    doesCurrentItemExists = currentItems?.some(
      (someItem) => someItem.id === animeToRender.id,
    );
    clearTimeout(notificationRef.current);
    notificationKey.current += 1;

    if (!doesCurrentItemExists) {
      updateList(
        item,
        animeToRender,
        currentItems,
        "add",
        isMobile,
        setShowAddDetails,
      );

      setAddNotification((prev) => {
        return {
          ...prev,
          ...{
            message: `${animeToRender.title.romaji} has been added to ${item.item}`,
            show: true,
            type: "addedNotification",
          },
        };
      });

      notificationRef.current = setTimeout(() => {
        setAddNotification((prev) => {
          return { ...prev, ...{ show: false } };
        });
      }, 1000);
    } else if (doesCurrentItemExists) {
      updateList(
        item,
        animeToRender,
        currentItems,
        "remove",
        isMobile,
        setShowAddDetails,
      );

      setAddNotification((prev) => {
        return {
          ...prev,
          ...{
            message: `${animeToRender.title.romaji} has been removed from ${item.item}`,
            show: true,
            type: "removedNotification",
          },
        };
      });

      notificationRef.current = setTimeout(() => {
        setAddNotification((prev) => {
          return { ...prev, ...{ show: false } };
        });
      }, 1000);
    }
  }
  return (
    <motion.div
      className={animeOvrOrno ? "aniOvrAddDiv" : `aniCardAddDiv`}
      onMouseEnter={() => setShowAddDetails(true)}
      onMouseLeave={() => setShowAddDetails(false)}
    >
      <AnimatePresence>
        {
          <motion.div
            className={animeOvrOrno ? "ovrAddToWhat" : `addToWhat`}
            initial={{ scale: 0, opacity: 0 }}
            animate={
              animeOvrOrno
                ? { opacity: 1, scale: 1 }
                : showAddDetails
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0, opacity: 0 }
            }
            transition={{ type: "spring", duration: "0.4" }}
          >
            {addItems.map((item, index) => {
              return (
                <button
                  className={`iconButtons`}
                  key={index}
                  tabIndex={showAddDetails ? 0 : -1}
                >
                  <item.icon
                    className={
                      animeOvrOrno
                        ? "ovrAddToIcon allAddIcons"
                        : `addToIcon allAddIcons`
                    }
                    size={"100%"}
                    onClick={() => handleAdd(item, index)}
                    id={`addTo${item.item}`}
                  />
                </button>
              );
            })}
          </motion.div>
        }
      </AnimatePresence>
      {!animeOvrOrno && (
        <motion.div
          onClick={() => {
            setShowAddDetails((prev) => !prev);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              setShowAddDetails((prev) => {
                return !prev;
              });
            }
          }}
          className={animeOvrOrno ? "aniOvrAdd" : `aniCardAdd`}
          tabIndex={0}
          animate={
            navigator.maxTouchPoints > 0 ||
            !window.matchMedia("(pointer: fine)").matches ||
            showAdd
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0 }
          }
          transition={{ type: "spring", duration: 0.8 }}
        >
          <button className="iconButtons">
            <IoAddCircle size={"100%"} className="addIcon allAddIcons" />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
export default AnimeAdd;
