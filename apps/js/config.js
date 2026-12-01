// Use the local backend during local development. Use the deployed API in hosted builds.
(function () {
  var host = location.hostname;
  var isLocal = host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0";
  window.KF_API_URL = window.KF_API_URL ||
    (location.protocol === "file:" ? "http://127.0.0.1:3000" :
      isLocal ? location.origin : "https://kassifleet-api.onrender.com");
})();
