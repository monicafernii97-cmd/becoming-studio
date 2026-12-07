// Sends a sign-in result back to the Becoming Studio running on her own computer.
// The studio puts its address in the OAuth state as "<nonce>.<base64url(origin)>".
// Only local or home-network addresses are accepted, so this page can't send anyone elsewhere.
(function () {
  var platform = document.documentElement.getAttribute("data-platform");
  var q = new URLSearchParams(location.search);
  var state = q.get("state") || "";
  var origin = "http://localhost:8770";
  var dot = state.lastIndexOf(".");
  if (dot > 0) {
    try {
      var b = state.slice(dot + 1).replace(/-/g, "+").replace(/_/g, "/");
      while (b.length % 4) b += "=";
      origin = atob(b);
    } catch (e) { origin = ""; }
  }
  var ok = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\]|10(\.\d{1,3}){3}|192\.168(\.\d{1,3}){2}|172\.(1[6-9]|2\d|3[01])(\.\d{1,3}){2})(:\d{1,5})?$/.test(origin);
  var msg = document.getElementById("msg");
  if (!ok || !/^(tiktok|instagram)$/.test(platform)) {
    msg.textContent = "This sign-in link didn't come from your studio. Go back to Becoming Studio and press Connect again.";
    return;
  }
  location.replace(origin + "/oauth/" + platform + location.search);
})();
