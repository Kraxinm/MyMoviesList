function horizentalToVertical(refEl, e) {
  if (refEl.scrollWidth > refEl.clientWidth) {
    e.preventDefault();
    refEl.scrollLeft += e.deltaY;
  }
}

export default horizentalToVertical;
