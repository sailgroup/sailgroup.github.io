/*! SAIL, Spectroscopy and AI Lab (sail.kookmin.ac.kr). Designed and built by Chanjoong Kim (김찬중, github.com/chanjoongx), https://chanjoongx.com, cj@chanjoongx.com */
// Runs in the head, before anything is drawn (publications.html, `first_script`). An address
// that asks for the map (?view=map) keeps the papers out of sight until pubs-map.js has drawn
// it; else the list shows for a moment and the page jumps (D79).
if (/[?&]view=map(&|$)/.test(location.search)) document.documentElement.classList.add("to-map");
