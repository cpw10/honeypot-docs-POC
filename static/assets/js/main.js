/*! For license information please see main.js.LICENSE.txt */
(() => {
  var e = {
      215: (e, t, n) => {
        var o, r, i;
        (i = function () {
          function e() {
            for (var e = 0, t = {}; e < arguments.length; e++) {
              var n = arguments[e];
              for (var o in n) t[o] = n[o];
            }
            return t;
          }
          function t(e) {
            return e.replace(/(%[0-9A-Z]{2})+/g, decodeURIComponent);
          }
          return (function n(o) {
            function r() {}
            function i(t, n, i) {
              if ("undefined" != typeof document) {
                "number" ==
                  typeof (i = e({ path: "/" }, r.defaults, i)).expires &&
                  (i.expires = new Date(1 * new Date() + 864e5 * i.expires)),
                  (i.expires = i.expires ? i.expires.toUTCString() : "");
                try {
                  var c = JSON.stringify(n);
                  /^[\{\[]/.test(c) && (n = c);
                } catch (e) {}
                (n = o.write
                  ? o.write(n, t)
                  : encodeURIComponent(String(n)).replace(
                      /%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g,
                      decodeURIComponent
                    )),
                  (t = encodeURIComponent(String(t))
                    .replace(/%(23|24|26|2B|5E|60|7C)/g, decodeURIComponent)
                    .replace(/[\(\)]/g, escape));
                var a = "";
                for (var s in i)
                  i[s] &&
                    ((a += "; " + s),
                    !0 !== i[s] && (a += "=" + i[s].split(";")[0]));
                return (document.cookie = t + "=" + n + a);
              }
            }
            function c(e, n) {
              if ("undefined" != typeof document) {
                for (
                  var r = {},
                    i = document.cookie ? document.cookie.split("; ") : [],
                    c = 0;
                  c < i.length;
                  c++
                ) {
                  var a = i[c].split("="),
                    s = a.slice(1).join("=");
                  n || '"' !== s.charAt(0) || (s = s.slice(1, -1));
                  try {
                    var d = t(a[0]);
                    if (((s = (o.read || o)(s, d) || t(s)), n))
                      try {
                        s = JSON.parse(s);
                      } catch (e) {}
                    if (((r[d] = s), e === d)) break;
                  } catch (e) {}
                }
                return e ? r[e] : r;
              }
            }
            return (
              (r.set = i),
              (r.get = function (e) {
                return c(e, !1);
              }),
              (r.getJSON = function (e) {
                return c(e, !0);
              }),
              (r.remove = function (t, n) {
                i(t, "", e(n, { expires: -1 }));
              }),
              (r.defaults = {}),
              (r.withConverter = n),
              r
            );
          })(function () {});
        }),
          void 0 ===
            (r = "function" == typeof (o = i) ? o.call(t, n, t, e) : o) ||
            (e.exports = r),
          (e.exports = i());
      },
    },
    t = {};
  if (
    (((window.App = {}).uiBaseUrl = "https://ui.honeypot.io"),
    window.location.search.includes("hide-nav=true"))
  ) {
    const e = document.getElementById("header"),
      t = document.getElementById("sidebar"),
      n = document.getElementById("docs-inner-container");
    (e.style.display = "none"),
      (t.style.display = "none"),
      n.classList.add("lms");
  }
  for (
    var n = document
        .getElementsByClassName("docs-content")[0]
        .getElementsByTagName("a"),
      o = 0,
      r = n.length;
    o < r;
    o++
  )
    if (n[o].hostname != window.location.hostname && n[o].href) {
      (n[o].target = "_blank"), n[o].classList.add("external");
      var i = document.createElement("img");
      (i.src = "/icons/external-link.svg"),
        (i.alt = "external-link"),
        n[o].appendChild(i);
    }
  function c(e) {
    for (
      var t = window.location.search.substring(1).split("&"), n = 0;
      n < t.length;
      n++
    ) {
      var o = t[n].split("=");
      if (o[0] == e) return o[1];
    }
    return "";
  }
  (window.Cookies = (function n(o) {
    var r = t[o];
    if (void 0 !== r) return r.exports;
    var i = (t[o] = { exports: {} });
    return e[o](i, i.exports, n), i.exports;
  })(215)),
    window.Cookies.get("hcCookies") ||
      (document.getElementById("cookies-banner").style.display = "block");
  var a = "utmsf",
    s = {
      t: new Date().getTime(),
      pg: window.location.href,
      ref: window.document.referrer,
      src: c("utm_source"),
      med: c("utm_medium"),
      cam: c("utm_campaign"),
      ter: c("utm_term"),
      con: c("utm_content"),
    },
    d = {
      expires: 365,
      domain: "localhost" == window.location.hostname ? void 0 : ".honeypot.io",
    };
  Cookies.get(a) || Cookies.set(a, s, d), Cookies.set("utmsl", s, d);
})();
