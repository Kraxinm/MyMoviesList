import { useEffect } from "react";

function useVerticalToHorizontal({ elementRef }) {
  useEffect(() => {
    console.log(elementRef);

    if (!elementRef) return;
    const handleWheel = (e) => {
      if (elementRef.scrollWidth > elementRef.clientWidth) {
        e.preventDefault();
        elementRef.scrollLeft += e.deltaY;
      }
    };

    elementRef.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      elementRef.removeEventListener("wheel", handleWheel);
    };
  }, [elementRef]);
}
export default useVerticalToHorizontal;
