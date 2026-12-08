(function () {
  var frame = document.getElementById("evergreen-viewer");
  if (!frame) return;

  var source = frame.getAttribute("data-iiif");
  if (!source) return;

  function start() {
    if (frame.getAttribute("data-ready") === "true") return;
    frame.setAttribute("data-ready", "true");

    var script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/openseadragon@5.0.1/build/openseadragon/openseadragon.min.js";
    script.onload = function () {
      window.OpenSeadragon({
        element: frame,
        prefixUrl: "https://cdn.jsdelivr.net/npm/openseadragon@5.0.1/build/openseadragon/images/",
        tileSources: source,
        showNavigator: true,
        navigatorPosition: "BOTTOM_RIGHT",
        navigatorSizeRatio: 0.15,
        visibilityRatio: 1,
        constrainDuringPan: true,
        crossOriginPolicy: "Anonymous",
        homeFillsViewer: false,
        gestureSettingsMouse: {
          scrollToZoom: true,
          clickToZoom: true,
          dblClickToZoom: true
        }
      });
    };
    document.head.appendChild(script);
  }

  if (!("IntersectionObserver" in window)) {
    start();
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    if (entries.some(function (entry) { return entry.isIntersecting; })) {
      observer.disconnect();
      start();
    }
  }, { rootMargin: "240px 0px" });

  observer.observe(frame);
})();
