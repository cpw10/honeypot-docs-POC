(() => {
  var t = {
      132: (t) => {
        "use strict";
        function e(t) {
          return "function" == typeof t;
        }
        var n = console.error.bind(console);
        function r(t, e, n) {
          var r = !!t[e] && t.propertyIsEnumerable(e);
          Object.defineProperty(t, e, {
            configurable: !0,
            enumerable: r,
            writable: !0,
            value: n,
          });
        }
        function o(t) {
          t &&
            t.logger &&
            (e(t.logger)
              ? (n = t.logger)
              : n("new logger isn't a function, not replacing"));
        }
        function i(t, o, i) {
          if (t && t[o]) {
            if (!i) return n("no wrapper function"), void n(new Error().stack);
            if (e(t[o]) && e(i)) {
              var a = t[o],
                s = i(a, o);
              return (
                r(s, "__original", a),
                r(s, "__unwrap", function () {
                  t[o] === s && r(t, o, a);
                }),
                r(s, "__wrapped", !0),
                r(t, o, s),
                s
              );
            }
            n("original object and wrapper must be functions");
          } else n("no original function " + o + " to wrap");
        }
        function a(t, e) {
          return t && t[e]
            ? t[e].__unwrap
              ? t[e].__unwrap()
              : void n(
                  "no original to unwrap to -- has " +
                    e +
                    " already been unwrapped?"
                )
            : (n("no function to unwrap."), void n(new Error().stack));
        }
        (o.wrap = i),
          (o.massWrap = function (t, e, r) {
            if (!t)
              return (
                n("must provide one or more modules to patch"),
                void n(new Error().stack)
              );
            Array.isArray(t) || (t = [t]),
              e && Array.isArray(e)
                ? t.forEach(function (t) {
                    e.forEach(function (e) {
                      i(t, e, r);
                    });
                  })
                : n("must provide one or more functions to wrap on modules");
          }),
          (o.unwrap = a),
          (o.massUnwrap = function (t, e) {
            if (!t)
              return (
                n("must provide one or more modules to patch"),
                void n(new Error().stack)
              );
            Array.isArray(t) || (t = [t]),
              e && Array.isArray(e)
                ? t.forEach(function (t) {
                    e.forEach(function (e) {
                      a(t, e);
                    });
                  })
                : n("must provide one or more functions to unwrap on modules");
          }),
          (t.exports = o);
      },
      232: function (t, e, n) {
        var r;
        !(function (o, i) {
          "use strict";
          var a = "function",
            s = "undefined",
            u = "object",
            c = "string",
            l = "major",
            p = "model",
            f = "name",
            d = "type",
            h = "vendor",
            v = "version",
            _ = "architecture",
            m = "console",
            g = "mobile",
            y = "tablet",
            b = "smarttv",
            E = "wearable",
            T = "embedded",
            w = "Amazon",
            S = "Apple",
            O = "ASUS",
            A = "BlackBerry",
            L = "Browser",
            R = "Chrome",
            P = "Firefox",
            C = "Google",
            N = "Huawei",
            x = "LG",
            I = "Microsoft",
            D = "Motorola",
            M = "Opera",
            k = "Samsung",
            U = "Sharp",
            j = "Sony",
            B = "Xiaomi",
            F = "Zebra",
            H = "Facebook",
            V = "Chromium OS",
            G = "Mac OS",
            X = " Browser",
            $ = function (t) {
              for (var e = {}, n = 0; n < t.length; n++)
                e[t[n].toUpperCase()] = t[n];
              return e;
            },
            z = function (t, e) {
              return typeof t === c && -1 !== q(e).indexOf(q(t));
            },
            q = function (t) {
              return t.toLowerCase();
            },
            K = function (t, e) {
              if (typeof t === c)
                return (
                  (t = t.replace(/^\s\s*/, "")),
                  typeof e === s ? t : t.substring(0, 500)
                );
            },
            W = function (t, e) {
              for (var n, r, o, s, c, l, p = 0; p < e.length && !c; ) {
                var f = e[p],
                  d = e[p + 1];
                for (n = r = 0; n < f.length && !c && f[n]; )
                  if ((c = f[n++].exec(t)))
                    for (o = 0; o < d.length; o++)
                      (l = c[++r]),
                        typeof (s = d[o]) === u && s.length > 0
                          ? 2 === s.length
                            ? typeof s[1] == a
                              ? (this[s[0]] = s[1].call(this, l))
                              : (this[s[0]] = s[1])
                            : 3 === s.length
                            ? typeof s[1] !== a || (s[1].exec && s[1].test)
                              ? (this[s[0]] = l ? l.replace(s[1], s[2]) : i)
                              : (this[s[0]] = l ? s[1].call(this, l, s[2]) : i)
                            : 4 === s.length &&
                              (this[s[0]] = l
                                ? s[3].call(this, l.replace(s[1], s[2]))
                                : i)
                          : (this[s] = l || i);
                p += 2;
              }
            },
            Z = function (t, e) {
              for (var n in e)
                if (typeof e[n] === u && e[n].length > 0) {
                  for (var r = 0; r < e[n].length; r++)
                    if (z(e[n][r], t)) return "?" === n ? i : n;
                } else if (z(e[n], t)) return "?" === n ? i : n;
              return e.hasOwnProperty("*") ? e["*"] : t;
            },
            Y = {
              ME: "4.90",
              "NT 3.11": "NT3.51",
              "NT 4.0": "NT4.0",
              2e3: "NT 5.0",
              XP: ["NT 5.1", "NT 5.2"],
              Vista: "NT 6.0",
              7: "NT 6.1",
              8: "NT 6.2",
              8.1: "NT 6.3",
              10: ["NT 6.4", "NT 10.0"],
              RT: "ARM",
            },
            Q = {
              browser: [
                [/\b(?:crmo|crios)\/([\w\.]+)/i],
                [v, [f, "Chrome"]],
                [/edg(?:e|ios|a)?\/([\w\.]+)/i],
                [v, [f, "Edge"]],
                [
                  /(opera mini)\/([-\w\.]+)/i,
                  /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
                  /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i,
                ],
                [f, v],
                [/opios[\/ ]+([\w\.]+)/i],
                [v, [f, M + " Mini"]],
                [/\bop(?:rg)?x\/([\w\.]+)/i],
                [v, [f, M + " GX"]],
                [/\bopr\/([\w\.]+)/i],
                [v, [f, M]],
                [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
                [v, [f, "Baidu"]],
                [
                  /(kindle)\/([\w\.]+)/i,
                  /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
                  /(avant|iemobile|slim)\s?(?:browser)?[\/ ]?([\w\.]*)/i,
                  /(?:ms|\()(ie) ([\w\.]+)/i,
                  /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio)\/([-\w\.]+)/i,
                  /(heytap|ovi)browser\/([\d\.]+)/i,
                  /(weibo)__([\d\.]+)/i,
                ],
                [f, v],
                [/quark(?:pc)?\/([-\w\.]+)/i],
                [v, [f, "Quark"]],
                [/\bddg\/([\w\.]+)/i],
                [v, [f, "DuckDuckGo"]],
                [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
                [v, [f, "UC" + L]],
                [
                  /microm.+\bqbcore\/([\w\.]+)/i,
                  /\bqbcore\/([\w\.]+).+microm/i,
                  /micromessenger\/([\w\.]+)/i,
                ],
                [v, [f, "WeChat"]],
                [/konqueror\/([\w\.]+)/i],
                [v, [f, "Konqueror"]],
                [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
                [v, [f, "IE"]],
                [/ya(?:search)?browser\/([\w\.]+)/i],
                [v, [f, "Yandex"]],
                [/slbrowser\/([\w\.]+)/i],
                [v, [f, "Smart Lenovo " + L]],
                [/(avast|avg)\/([\w\.]+)/i],
                [[f, /(.+)/, "$1 Secure " + L], v],
                [/\bfocus\/([\w\.]+)/i],
                [v, [f, P + " Focus"]],
                [/\bopt\/([\w\.]+)/i],
                [v, [f, M + " Touch"]],
                [/coc_coc\w+\/([\w\.]+)/i],
                [v, [f, "Coc Coc"]],
                [/dolfin\/([\w\.]+)/i],
                [v, [f, "Dolphin"]],
                [/coast\/([\w\.]+)/i],
                [v, [f, M + " Coast"]],
                [/miuibrowser\/([\w\.]+)/i],
                [v, [f, "MIUI " + L]],
                [/fxios\/([-\w\.]+)/i],
                [v, [f, P]],
                [/\bqihu|(qi?ho?o?|360)browser/i],
                [[f, "360" + X]],
                [/\b(qq)\/([\w\.]+)/i],
                [[f, /(.+)/, "$1Browser"], v],
                [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
                [[f, /(.+)/, "$1" + X], v],
                [/samsungbrowser\/([\w\.]+)/i],
                [v, [f, k + " Internet"]],
                [/(comodo_dragon)\/([\w\.]+)/i],
                [[f, /_/g, " "], v],
                [/metasr[\/ ]?([\d\.]+)/i],
                [v, [f, "Sogou Explorer"]],
                [/(sogou)mo\w+\/([\d\.]+)/i],
                [[f, "Sogou Mobile"], v],
                [
                  /(electron)\/([\w\.]+) safari/i,
                  /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
                  /m?(qqbrowser|2345Explorer)[\/ ]?([\w\.]+)/i,
                ],
                [f, v],
                [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
                [f],
                [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
                [[f, H], v],
                [
                  /(Klarna)\/([\w\.]+)/i,
                  /(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
                  /(naver)\(.*?(\d+\.[\w\.]+).*\)/i,
                  /safari (line)\/([\w\.]+)/i,
                  /\b(line)\/([\w\.]+)\/iab/i,
                  /(alipay)client\/([\w\.]+)/i,
                  /(twitter)(?:and| f.+e\/([\w\.]+))/i,
                  /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i,
                ],
                [f, v],
                [/\bgsa\/([\w\.]+) .*safari\//i],
                [v, [f, "GSA"]],
                [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
                [v, [f, "TikTok"]],
                [/headlesschrome(?:\/([\w\.]+)| )/i],
                [v, [f, R + " Headless"]],
                [/ wv\).+(chrome)\/([\w\.]+)/i],
                [[f, R + " WebView"], v],
                [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
                [v, [f, "Android " + L]],
                [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
                [f, v],
                [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
                [v, [f, "Mobile Safari"]],
                [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
                [v, f],
                [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
                [
                  f,
                  [
                    v,
                    Z,
                    {
                      "1.0": "/8",
                      1.2: "/1",
                      1.3: "/3",
                      "2.0": "/412",
                      "2.0.2": "/416",
                      "2.0.3": "/417",
                      "2.0.4": "/419",
                      "?": "/",
                    },
                  ],
                ],
                [/(webkit|khtml)\/([\w\.]+)/i],
                [f, v],
                [/(navigator|netscape\d?)\/([-\w\.]+)/i],
                [[f, "Netscape"], v],
                [/(wolvic)\/([\w\.]+)/i],
                [f, v],
                [/mobile vr; rv:([\w\.]+)\).+firefox/i],
                [v, [f, P + " Reality"]],
                [
                  /ekiohf.+(flow)\/([\w\.]+)/i,
                  /(swiftfox)/i,
                  /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
                  /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,
                  /(firefox)\/([\w\.]+)/i,
                  /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,
                  /(polaris|lynx|dillo|icab|doris|amaya|w3m|netsurf|obigo|mosaic|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
                  /(links) \(([\w\.]+)/i,
                ],
                [f, [v, /_/g, "."]],
                [/(cobalt)\/([\w\.]+)/i],
                [f, [v, /master.|lts./, ""]],
              ],
              cpu: [
                [/(?:(amd|x(?:(?:86|64)[-_])?|wow|win)64)[;\)]/i],
                [[_, "amd64"]],
                [/(ia32(?=;))/i],
                [[_, q]],
                [/((?:i[346]|x)86)[;\)]/i],
                [[_, "ia32"]],
                [/\b(aarch64|arm(v?8e?l?|_?64))\b/i],
                [[_, "arm64"]],
                [/\b(arm(?:v[67])?ht?n?[fl]p?)\b/i],
                [[_, "armhf"]],
                [/windows (ce|mobile); ppc;/i],
                [[_, "arm"]],
                [/((?:ppc|powerpc)(?:64)?)(?: mac|;|\))/i],
                [[_, /ower/, "", q]],
                [/(sun4\w)[;\)]/i],
                [[_, "sparc"]],
                [
                  /((?:avr32|ia64(?=;))|68k(?=\))|\barm(?=v(?:[1-7]|[5-7]1)l?|;|eabi)|(?=atmel )avr|(?:irix|mips|sparc)(?:64)?\b|pa-risc)/i,
                ],
                [[_, q]],
              ],
              device: [
                [
                  /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i,
                ],
                [p, [h, k], [d, y]],
                [
                  /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
                  /samsung[- ]((?!sm-[lr])[-\w]+)/i,
                  /sec-(sgh\w+)/i,
                ],
                [p, [h, k], [d, g]],
                [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
                [p, [h, S], [d, g]],
                [
                  /\((ipad);[-\w\),; ]+apple/i,
                  /applecoremedia\/[\w\.]+ \((ipad)/i,
                  /\b(ipad)\d\d?,\d\d?[;\]].+ios/i,
                ],
                [p, [h, S], [d, y]],
                [/(macintosh);/i],
                [p, [h, S]],
                [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
                [p, [h, U], [d, g]],
                [/\b((?:ag[rs][23]?|bah2?|sht?|btv)-a?[lw]\d{2})\b(?!.+d\/s)/i],
                [p, [h, N], [d, y]],
                [
                  /(?:huawei|honor)([-\w ]+)[;\)]/i,
                  /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i,
                ],
                [p, [h, N], [d, g]],
                [
                  /\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,
                  /\b; (\w+) build\/hm\1/i,
                  /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
                  /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,
                  /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,
                  /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i,
                ],
                [
                  [p, /_/g, " "],
                  [h, B],
                  [d, g],
                ],
                [
                  /oid[^\)]+; (2\d{4}(283|rpbf)[cgl])( bui|\))/i,
                  /\b(mi[-_ ]?(?:pad)(?:[\w_ ]+))(?: bui|\))/i,
                ],
                [
                  [p, /_/g, " "],
                  [h, B],
                  [d, y],
                ],
                [
                  /; (\w+) bui.+ oppo/i,
                  /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i,
                ],
                [p, [h, "OPPO"], [d, g]],
                [/\b(opd2\d{3}a?) bui/i],
                [p, [h, "OPPO"], [d, y]],
                [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
                [p, [h, "Vivo"], [d, g]],
                [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
                [p, [h, "Realme"], [d, g]],
                [
                  /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
                  /\bmot(?:orola)?[- ](\w*)/i,
                  /((?:moto[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i,
                ],
                [p, [h, D], [d, g]],
                [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
                [p, [h, D], [d, y]],
                [
                  /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i,
                ],
                [p, [h, x], [d, y]],
                [
                  /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
                  /\blg[-e;\/ ]+((?!browser|netcast|android tv)\w+)/i,
                  /\blg-?([\d\w]+) bui/i,
                ],
                [p, [h, x], [d, g]],
                [
                  /(ideatab[-\w ]+)/i,
                  /lenovo ?(s[56]000[-\w]+|tab(?:[\w ]+)|yt[-\d\w]{6}|tb[-\d\w]{6})/i,
                ],
                [p, [h, "Lenovo"], [d, y]],
                [
                  /(?:maemo|nokia).*(n900|lumia \d+)/i,
                  /nokia[-_ ]?([-\w\.]*)/i,
                ],
                [
                  [p, /_/g, " "],
                  [h, "Nokia"],
                  [d, g],
                ],
                [/(pixel c)\b/i],
                [p, [h, C], [d, y]],
                [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
                [p, [h, C], [d, g]],
                [
                  /droid.+ (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i,
                ],
                [p, [h, j], [d, g]],
                [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
                [
                  [p, "Xperia Tablet"],
                  [h, j],
                  [d, y],
                ],
                [
                  / (kb2005|in20[12]5|be20[12][59])\b/i,
                  /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i,
                ],
                [p, [h, "OnePlus"], [d, g]],
                [
                  /(alexa)webm/i,
                  /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
                  /(kf[a-z]+)( bui|\)).+silk\//i,
                ],
                [p, [h, w], [d, y]],
                [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
                [
                  [p, /(.+)/g, "Fire Phone $1"],
                  [h, w],
                  [d, g],
                ],
                [/(playbook);[-\w\),; ]+(rim)/i],
                [p, h, [d, y]],
                [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
                [p, [h, A], [d, g]],
                [
                  /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i,
                ],
                [p, [h, O], [d, y]],
                [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
                [p, [h, O], [d, g]],
                [/(nexus 9)/i],
                [p, [h, "HTC"], [d, y]],
                [
                  /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
                  /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
                  /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i,
                ],
                [h, [p, /_/g, " "], [d, g]],
                [
                  /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i,
                ],
                [p, [h, "TCL"], [d, y]],
                [/(itel) ((\w+))/i],
                [
                  [h, q],
                  p,
                  [d, Z, { tablet: ["p10001l", "w7001"], "*": "mobile" }],
                ],
                [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
                [p, [h, "Acer"], [d, y]],
                [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
                [p, [h, "Meizu"], [d, g]],
                [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
                [p, [h, "Ulefone"], [d, g]],
                [/droid.+; (a(?:015|06[35]|142p?))/i],
                [p, [h, "Nothing"], [d, g]],
                [
                  /(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus|dell|meizu|motorola|polytron|infinix|tecno)[-_ ]?([-\w]*)/i,
                  /(hp) ([\w ]+\w)/i,
                  /(asus)-?(\w+)/i,
                  /(microsoft); (lumia[\w ]+)/i,
                  /(lenovo)[-_ ]?([-\w]+)/i,
                  /(jolla)/i,
                  /(oppo) ?([\w ]+) bui/i,
                ],
                [h, p, [d, g]],
                [
                  /(kobo)\s(ereader|touch)/i,
                  /(archos) (gamepad2?)/i,
                  /(hp).+(touchpad(?!.+tablet)|tablet)/i,
                  /(kindle)\/([\w\.]+)/i,
                  /(nook)[\w ]+build\/(\w+)/i,
                  /(dell) (strea[kpr\d ]*[\dko])/i,
                  /(le[- ]+pan)[- ]+(\w{1,9}) bui/i,
                  /(trinity)[- ]*(t\d{3}) bui/i,
                  /(gigaset)[- ]+(q\w{1,9}) bui/i,
                  /(vodafone) ([\w ]+)(?:\)| bui)/i,
                ],
                [h, p, [d, y]],
                [/(surface duo)/i],
                [p, [h, I], [d, y]],
                [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
                [p, [h, "Fairphone"], [d, g]],
                [/(u304aa)/i],
                [p, [h, "AT&T"], [d, g]],
                [/\bsie-(\w*)/i],
                [p, [h, "Siemens"], [d, g]],
                [/\b(rct\w+) b/i],
                [p, [h, "RCA"], [d, y]],
                [/\b(venue[\d ]{2,7}) b/i],
                [p, [h, "Dell"], [d, y]],
                [/\b(q(?:mv|ta)\w+) b/i],
                [p, [h, "Verizon"], [d, y]],
                [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
                [p, [h, "Barnes & Noble"], [d, y]],
                [/\b(tm\d{3}\w+) b/i],
                [p, [h, "NuVision"], [d, y]],
                [/\b(k88) b/i],
                [p, [h, "ZTE"], [d, y]],
                [/\b(nx\d{3}j) b/i],
                [p, [h, "ZTE"], [d, g]],
                [/\b(gen\d{3}) b.+49h/i],
                [p, [h, "Swiss"], [d, g]],
                [/\b(zur\d{3}) b/i],
                [p, [h, "Swiss"], [d, y]],
                [/\b((zeki)?tb.*\b) b/i],
                [p, [h, "Zeki"], [d, y]],
                [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
                [[h, "Dragon Touch"], p, [d, y]],
                [/\b(ns-?\w{0,9}) b/i],
                [p, [h, "Insignia"], [d, y]],
                [/\b((nxa|next)-?\w{0,9}) b/i],
                [p, [h, "NextBook"], [d, y]],
                [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
                [[h, "Voice"], p, [d, g]],
                [/\b(lvtel\-)?(v1[12]) b/i],
                [[h, "LvTel"], p, [d, g]],
                [/\b(ph-1) /i],
                [p, [h, "Essential"], [d, g]],
                [/\b(v(100md|700na|7011|917g).*\b) b/i],
                [p, [h, "Envizen"], [d, y]],
                [/\b(trio[-\w\. ]+) b/i],
                [p, [h, "MachSpeed"], [d, y]],
                [/\btu_(1491) b/i],
                [p, [h, "Rotor"], [d, y]],
                [/(shield[\w ]+) b/i],
                [p, [h, "Nvidia"], [d, y]],
                [/(sprint) (\w+)/i],
                [h, p, [d, g]],
                [/(kin\.[onetw]{3})/i],
                [
                  [p, /\./g, " "],
                  [h, I],
                  [d, g],
                ],
                [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
                [p, [h, F], [d, y]],
                [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
                [p, [h, F], [d, g]],
                [/smart-tv.+(samsung)/i],
                [h, [d, b]],
                [/hbbtv.+maple;(\d+)/i],
                [
                  [p, /^/, "SmartTV"],
                  [h, k],
                  [d, b],
                ],
                [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
                [
                  [h, x],
                  [d, b],
                ],
                [/(apple) ?tv/i],
                [h, [p, S + " TV"], [d, b]],
                [/crkey/i],
                [
                  [p, R + "cast"],
                  [h, C],
                  [d, b],
                ],
                [/droid.+aft(\w+)( bui|\))/i],
                [p, [h, w], [d, b]],
                [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
                [p, [h, U], [d, b]],
                [/(bravia[\w ]+)( bui|\))/i],
                [p, [h, j], [d, b]],
                [/(mitv-\w{5}) bui/i],
                [p, [h, B], [d, b]],
                [/Hbbtv.*(technisat) (.*);/i],
                [h, p, [d, b]],
                [
                  /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
                  /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i,
                ],
                [
                  [h, K],
                  [p, K],
                  [d, b],
                ],
                [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
                [[d, b]],
                [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
                [h, p, [d, m]],
                [/droid.+; (shield) bui/i],
                [p, [h, "Nvidia"], [d, m]],
                [/(playstation [345portablevi]+)/i],
                [p, [h, j], [d, m]],
                [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
                [p, [h, I], [d, m]],
                [/\b(sm-[lr]\d\d[05][fnuw]?s?)\b/i],
                [p, [h, k], [d, E]],
                [/((pebble))app/i],
                [h, p, [d, E]],
                [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
                [p, [h, S], [d, E]],
                [/droid.+; (glass) \d/i],
                [p, [h, C], [d, E]],
                [/droid.+; (wt63?0{2,3})\)/i],
                [p, [h, F], [d, E]],
                [/(quest( \d| pro)?)/i],
                [p, [h, H], [d, E]],
                [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
                [h, [d, T]],
                [/(aeobc)\b/i],
                [p, [h, w], [d, T]],
                [
                  /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i,
                ],
                [p, [d, g]],
                [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
                [p, [d, y]],
                [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
                [[d, y]],
                [
                  /(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i,
                ],
                [[d, g]],
                [/(android[-\w\. ]{0,9});.+buil/i],
                [p, [h, "Generic"]],
              ],
              engine: [
                [/windows.+ edge\/([\w\.]+)/i],
                [v, [f, "EdgeHTML"]],
                [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
                [v, [f, "Blink"]],
                [
                  /(presto)\/([\w\.]+)/i,
                  /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna)\/([\w\.]+)/i,
                  /ekioh(flow)\/([\w\.]+)/i,
                  /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,
                  /(icab)[\/ ]([23]\.[\d\.]+)/i,
                  /\b(libweb)/i,
                ],
                [f, v],
                [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
                [v, f],
              ],
              os: [
                [/microsoft (windows) (vista|xp)/i],
                [f, v],
                [/(windows (?:phone(?: os)?|mobile))[\/ ]?([\d\.\w ]*)/i],
                [f, [v, Z, Y]],
                [
                  /windows nt 6\.2; (arm)/i,
                  /windows[\/ ]?([ntce\d\. ]+\w)(?!.+xbox)/i,
                  /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i,
                ],
                [
                  [v, Z, Y],
                  [f, "Windows"],
                ],
                [
                  /ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i,
                  /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
                  /cfnetwork\/.+darwin/i,
                ],
                [
                  [v, /_/g, "."],
                  [f, "iOS"],
                ],
                [
                  /(mac os x) ?([\w\. ]*)/i,
                  /(macintosh|mac_powerpc\b)(?!.+haiku)/i,
                ],
                [
                  [f, G],
                  [v, /_/g, "."],
                ],
                [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
                [v, f],
                [
                  /(android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish)[-\/ ]?([\w\.]*)/i,
                  /(blackberry)\w*\/([\w\.]*)/i,
                  /(tizen|kaios)[\/ ]([\w\.]+)/i,
                  /\((series40);/i,
                ],
                [f, v],
                [/\(bb(10);/i],
                [v, [f, A]],
                [/(?:symbian ?os|symbos|s60(?=;)|series60)[-\/ ]?([\w\.]*)/i],
                [v, [f, "Symbian"]],
                [
                  /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i,
                ],
                [v, [f, P + " OS"]],
                [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
                [v, [f, "webOS"]],
                [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
                [v, [f, "watchOS"]],
                [/crkey\/([\d\.]+)/i],
                [v, [f, R + "cast"]],
                [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
                [[f, V], v],
                [
                  /panasonic;(viera)/i,
                  /(netrange)mmh/i,
                  /(nettv)\/(\d+\.[\w\.]+)/i,
                  /(nintendo|playstation) ([wids345portablevuch]+)/i,
                  /(xbox); +xbox ([^\);]+)/i,
                  /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
                  /(mint)[\/\(\) ]?(\w*)/i,
                  /(mageia|vectorlinux)[; ]/i,
                  /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
                  /(hurd|linux) ?([\w\.]*)/i,
                  /(gnu) ?([\w\.]*)/i,
                  /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
                  /(haiku) (\w+)/i,
                ],
                [f, v],
                [/(sunos) ?([\w\.\d]*)/i],
                [[f, "Solaris"], v],
                [
                  /((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
                  /(aix) ((\d)(?=\.|\)| )[\w\.])*/i,
                  /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i,
                  /(unix) ?([\w\.]*)/i,
                ],
                [f, v],
              ],
            },
            J = function (t, e) {
              if ((typeof t === u && ((e = t), (t = i)), !(this instanceof J)))
                return new J(t, e).getResult();
              var n = typeof o !== s && o.navigator ? o.navigator : i,
                r = t || (n && n.userAgent ? n.userAgent : ""),
                m = n && n.userAgentData ? n.userAgentData : i,
                b = e
                  ? (function (t, e) {
                      var n = {};
                      for (var r in t)
                        e[r] && e[r].length % 2 == 0
                          ? (n[r] = e[r].concat(t[r]))
                          : (n[r] = t[r]);
                      return n;
                    })(Q, e)
                  : Q,
                E = n && n.userAgent == r;
              return (
                (this.getBrowser = function () {
                  var t,
                    e = {};
                  return (
                    (e[f] = i),
                    (e[v] = i),
                    W.call(e, r, b.browser),
                    (e[l] =
                      typeof (t = e[v]) === c
                        ? t.replace(/[^\d\.]/g, "").split(".")[0]
                        : i),
                    E &&
                      n &&
                      n.brave &&
                      typeof n.brave.isBrave == a &&
                      (e[f] = "Brave"),
                    e
                  );
                }),
                (this.getCPU = function () {
                  var t = {};
                  return (t[_] = i), W.call(t, r, b.cpu), t;
                }),
                (this.getDevice = function () {
                  var t = {};
                  return (
                    (t[h] = i),
                    (t[p] = i),
                    (t[d] = i),
                    W.call(t, r, b.device),
                    E && !t[d] && m && m.mobile && (t[d] = g),
                    E &&
                      "Macintosh" == t[p] &&
                      n &&
                      typeof n.standalone !== s &&
                      n.maxTouchPoints &&
                      n.maxTouchPoints > 2 &&
                      ((t[p] = "iPad"), (t[d] = y)),
                    t
                  );
                }),
                (this.getEngine = function () {
                  var t = {};
                  return (t[f] = i), (t[v] = i), W.call(t, r, b.engine), t;
                }),
                (this.getOS = function () {
                  var t = {};
                  return (
                    (t[f] = i),
                    (t[v] = i),
                    W.call(t, r, b.os),
                    E &&
                      !t[f] &&
                      m &&
                      m.platform &&
                      "Unknown" != m.platform &&
                      (t[f] = m.platform
                        .replace(/chrome os/i, V)
                        .replace(/macos/i, G)),
                    t
                  );
                }),
                (this.getResult = function () {
                  return {
                    ua: this.getUA(),
                    browser: this.getBrowser(),
                    engine: this.getEngine(),
                    os: this.getOS(),
                    device: this.getDevice(),
                    cpu: this.getCPU(),
                  };
                }),
                (this.getUA = function () {
                  return r;
                }),
                (this.setUA = function (t) {
                  return (
                    (r = typeof t === c && t.length > 500 ? K(t, 500) : t), this
                  );
                }),
                this.setUA(r),
                this
              );
            };
          (J.VERSION = "1.0.39"),
            (J.BROWSER = $([f, v, l])),
            (J.CPU = $([_])),
            (J.DEVICE = $([p, h, d, m, g, b, y, E, T])),
            (J.ENGINE = J.OS = $([f, v])),
            typeof e !== s
              ? (t.exports && (e = t.exports = J), (e.UAParser = J))
              : n.amdO
              ? (r = function () {
                  return J;
                }.call(e, n, e, t)) === i || (t.exports = r)
              : typeof o !== s && (o.UAParser = J);
          var tt = typeof o !== s && (o.jQuery || o.Zepto);
          if (tt && !tt.ua) {
            var et = new J();
            (tt.ua = et.getResult()),
              (tt.ua.get = function () {
                return et.getUA();
              }),
              (tt.ua.set = function (t) {
                et.setUA(t);
                var e = et.getResult();
                for (var n in e) tt.ua[n] = e[n];
              });
          }
        })("object" == typeof window ? window : this);
      },
    },
    e = {};
  function n(r) {
    var o = e[r];
    if (void 0 !== o) return o.exports;
    var i = (e[r] = { exports: {} });
    return t[r].call(i.exports, i, i.exports, n), i.exports;
  }
  (n.amdO = {}),
    (n.n = (t) => {
      var e = t && t.__esModule ? () => t.default : () => t;
      return n.d(e, { a: e }), e;
    }),
    (n.d = (t, e) => {
      for (var r in e)
        n.o(e, r) &&
          !n.o(t, r) &&
          Object.defineProperty(t, r, { enumerable: !0, get: e[r] });
    }),
    (n.g = (function () {
      if ("object" == typeof globalThis) return globalThis;
      try {
        return this || new Function("return this")();
      } catch (t) {
        if ("object" == typeof window) return window;
      }
    })()),
    (n.o = (t, e) => Object.prototype.hasOwnProperty.call(t, e)),
    (() => {
      "use strict";
      var t =
          "object" == typeof globalThis
            ? globalThis
            : "object" == typeof self
            ? self
            : "object" == typeof window
            ? window
            : "object" == typeof n.g
            ? n.g
            : {},
        e = "1.9.0",
        r = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/,
        o = (function (t) {
          var e = new Set([t]),
            n = new Set(),
            o = t.match(r);
          if (!o)
            return function () {
              return !1;
            };
          var i = +o[1],
            a = +o[2],
            s = +o[3];
          if (null != o[4])
            return function (e) {
              return e === t;
            };
          function u(t) {
            return n.add(t), !1;
          }
          function c(t) {
            return e.add(t), !0;
          }
          return function (t) {
            if (e.has(t)) return !0;
            if (n.has(t)) return !1;
            var o = t.match(r);
            if (!o) return u(t);
            var l = +o[1],
              p = +o[2],
              f = +o[3];
            return null != o[4] || i !== l
              ? u(t)
              : 0 === i
              ? a === p && s <= f
                ? c(t)
                : u(t)
              : a <= p
              ? c(t)
              : u(t);
          };
        })(e),
        i = e.split(".")[0],
        a = Symbol.for("opentelemetry.js.api." + i),
        s = t;
      function u(t, n, r, o) {
        var i;
        void 0 === o && (o = !1);
        var u = (s[a] =
          null !== (i = s[a]) && void 0 !== i ? i : { version: e });
        if (!o && u[t]) {
          var c = new Error(
            "@opentelemetry/api: Attempted duplicate registration of API: " + t
          );
          return r.error(c.stack || c.message), !1;
        }
        return u.version !== e
          ? ((c = new Error(
              "@opentelemetry/api: Registration of version v" +
                u.version +
                " for " +
                t +
                " does not match previously registered API v" +
                e
            )),
            r.error(c.stack || c.message),
            !1)
          : ((u[t] = n),
            r.debug(
              "@opentelemetry/api: Registered a global for " +
                t +
                " v" +
                e +
                "."
            ),
            !0);
      }
      function c(t) {
        var e,
          n,
          r = null === (e = s[a]) || void 0 === e ? void 0 : e.version;
        if (r && o(r))
          return null === (n = s[a]) || void 0 === n ? void 0 : n[t];
      }
      function l(t, n) {
        n.debug(
          "@opentelemetry/api: Unregistering a global for " + t + " v" + e + "."
        );
        var r = s[a];
        r && delete r[t];
      }
      var p,
        f = (function () {
          function t(t) {
            this._namespace = t.namespace || "DiagComponentLogger";
          }
          return (
            (t.prototype.debug = function () {
              for (var t = [], e = 0; e < arguments.length; e++)
                t[e] = arguments[e];
              return d("debug", this._namespace, t);
            }),
            (t.prototype.error = function () {
              for (var t = [], e = 0; e < arguments.length; e++)
                t[e] = arguments[e];
              return d("error", this._namespace, t);
            }),
            (t.prototype.info = function () {
              for (var t = [], e = 0; e < arguments.length; e++)
                t[e] = arguments[e];
              return d("info", this._namespace, t);
            }),
            (t.prototype.warn = function () {
              for (var t = [], e = 0; e < arguments.length; e++)
                t[e] = arguments[e];
              return d("warn", this._namespace, t);
            }),
            (t.prototype.verbose = function () {
              for (var t = [], e = 0; e < arguments.length; e++)
                t[e] = arguments[e];
              return d("verbose", this._namespace, t);
            }),
            t
          );
        })();
      function d(t, e, n) {
        var r = c("diag");
        if (r)
          return (
            n.unshift(e),
            r[t].apply(
              r,
              (function (t, e, n) {
                if (n || 2 === arguments.length)
                  for (var r, o = 0, i = e.length; o < i; o++)
                    (!r && o in e) ||
                      (r || (r = Array.prototype.slice.call(e, 0, o)),
                      (r[o] = e[o]));
                return t.concat(r || Array.prototype.slice.call(e));
              })(
                [],
                (function (t, e) {
                  var n = "function" == typeof Symbol && t[Symbol.iterator];
                  if (!n) return t;
                  var r,
                    o,
                    i = n.call(t),
                    a = [];
                  try {
                    for (; (void 0 === e || e-- > 0) && !(r = i.next()).done; )
                      a.push(r.value);
                  } catch (t) {
                    o = { error: t };
                  } finally {
                    try {
                      r && !r.done && (n = i.return) && n.call(i);
                    } finally {
                      if (o) throw o.error;
                    }
                  }
                  return a;
                })(n),
                !1
              )
            )
          );
      }
      !(function (t) {
        (t[(t.NONE = 0)] = "NONE"),
          (t[(t.ERROR = 30)] = "ERROR"),
          (t[(t.WARN = 50)] = "WARN"),
          (t[(t.INFO = 60)] = "INFO"),
          (t[(t.DEBUG = 70)] = "DEBUG"),
          (t[(t.VERBOSE = 80)] = "VERBOSE"),
          (t[(t.ALL = 9999)] = "ALL");
      })(p || (p = {}));
      var h = (function () {
          function t() {
            function t(t) {
              return function () {
                for (var e = [], n = 0; n < arguments.length; n++)
                  e[n] = arguments[n];
                var r = c("diag");
                if (r)
                  return r[t].apply(
                    r,
                    (function (t, e, n) {
                      if (n || 2 === arguments.length)
                        for (var r, o = 0, i = e.length; o < i; o++)
                          (!r && o in e) ||
                            (r || (r = Array.prototype.slice.call(e, 0, o)),
                            (r[o] = e[o]));
                      return t.concat(r || Array.prototype.slice.call(e));
                    })(
                      [],
                      (function (t, e) {
                        var n =
                          "function" == typeof Symbol && t[Symbol.iterator];
                        if (!n) return t;
                        var r,
                          o,
                          i = n.call(t),
                          a = [];
                        try {
                          for (
                            ;
                            (void 0 === e || e-- > 0) && !(r = i.next()).done;

                          )
                            a.push(r.value);
                        } catch (t) {
                          o = { error: t };
                        } finally {
                          try {
                            r && !r.done && (n = i.return) && n.call(i);
                          } finally {
                            if (o) throw o.error;
                          }
                        }
                        return a;
                      })(e),
                      !1
                    )
                  );
              };
            }
            var e = this;
            (e.setLogger = function (t, n) {
              var r, o, i;
              if ((void 0 === n && (n = { logLevel: p.INFO }), t === e)) {
                var a = new Error(
                  "Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation"
                );
                return (
                  e.error(
                    null !== (r = a.stack) && void 0 !== r ? r : a.message
                  ),
                  !1
                );
              }
              "number" == typeof n && (n = { logLevel: n });
              var s = c("diag"),
                l = (function (t, e) {
                  function n(n, r) {
                    var o = e[n];
                    return "function" == typeof o && t >= r
                      ? o.bind(e)
                      : function () {};
                  }
                  return (
                    t < p.NONE ? (t = p.NONE) : t > p.ALL && (t = p.ALL),
                    (e = e || {}),
                    {
                      error: n("error", p.ERROR),
                      warn: n("warn", p.WARN),
                      info: n("info", p.INFO),
                      debug: n("debug", p.DEBUG),
                      verbose: n("verbose", p.VERBOSE),
                    }
                  );
                })(null !== (o = n.logLevel) && void 0 !== o ? o : p.INFO, t);
              if (s && !n.suppressOverrideMessage) {
                var f =
                  null !== (i = new Error().stack) && void 0 !== i
                    ? i
                    : "<failed to generate stacktrace>";
                s.warn("Current logger will be overwritten from " + f),
                  l.warn(
                    "Current logger will overwrite one already registered from " +
                      f
                  );
              }
              return u("diag", l, e, !0);
            }),
              (e.disable = function () {
                l("diag", e);
              }),
              (e.createComponentLogger = function (t) {
                return new f(t);
              }),
              (e.verbose = t("verbose")),
              (e.debug = t("debug")),
              (e.info = t("info")),
              (e.warn = t("warn")),
              (e.error = t("error"));
          }
          return (
            (t.instance = function () {
              return (
                this._instance || (this._instance = new t()), this._instance
              );
            }),
            t
          );
        })(),
        v = h.instance();
      function _(t) {
        return Symbol.for(t);
      }
      var m = new (function t(e) {
          var n = this;
          (n._currentContext = e ? new Map(e) : new Map()),
            (n.getValue = function (t) {
              return n._currentContext.get(t);
            }),
            (n.setValue = function (e, r) {
              var o = new t(n._currentContext);
              return o._currentContext.set(e, r), o;
            }),
            (n.deleteValue = function (e) {
              var r = new t(n._currentContext);
              return r._currentContext.delete(e), r;
            });
        })(),
        g = (function () {
          function t() {}
          return (
            (t.prototype.active = function () {
              return m;
            }),
            (t.prototype.with = function (t, e, n) {
              for (var r = [], o = 3; o < arguments.length; o++)
                r[o - 3] = arguments[o];
              return e.call.apply(
                e,
                (function (t, e, n) {
                  if (n || 2 === arguments.length)
                    for (var r, o = 0, i = e.length; o < i; o++)
                      (!r && o in e) ||
                        (r || (r = Array.prototype.slice.call(e, 0, o)),
                        (r[o] = e[o]));
                  return t.concat(r || Array.prototype.slice.call(e));
                })(
                  [n],
                  (function (t, e) {
                    var n = "function" == typeof Symbol && t[Symbol.iterator];
                    if (!n) return t;
                    var r,
                      o,
                      i = n.call(t),
                      a = [];
                    try {
                      for (
                        ;
                        (void 0 === e || e-- > 0) && !(r = i.next()).done;

                      )
                        a.push(r.value);
                    } catch (t) {
                      o = { error: t };
                    } finally {
                      try {
                        r && !r.done && (n = i.return) && n.call(i);
                      } finally {
                        if (o) throw o.error;
                      }
                    }
                    return a;
                  })(r),
                  !1
                )
              );
            }),
            (t.prototype.bind = function (t, e) {
              return e;
            }),
            (t.prototype.enable = function () {
              return this;
            }),
            (t.prototype.disable = function () {
              return this;
            }),
            t
          );
        })(),
        y = "context",
        b = new g(),
        E = (function () {
          function t() {}
          return (
            (t.getInstance = function () {
              return (
                this._instance || (this._instance = new t()), this._instance
              );
            }),
            (t.prototype.setGlobalContextManager = function (t) {
              return u(y, t, h.instance());
            }),
            (t.prototype.active = function () {
              return this._getContextManager().active();
            }),
            (t.prototype.with = function (t, e, n) {
              for (var r, o = [], i = 3; i < arguments.length; i++)
                o[i - 3] = arguments[i];
              return (r = this._getContextManager()).with.apply(
                r,
                (function (t, e, n) {
                  if (n || 2 === arguments.length)
                    for (var r, o = 0, i = e.length; o < i; o++)
                      (!r && o in e) ||
                        (r || (r = Array.prototype.slice.call(e, 0, o)),
                        (r[o] = e[o]));
                  return t.concat(r || Array.prototype.slice.call(e));
                })(
                  [t, e, n],
                  (function (t, e) {
                    var n = "function" == typeof Symbol && t[Symbol.iterator];
                    if (!n) return t;
                    var r,
                      o,
                      i = n.call(t),
                      a = [];
                    try {
                      for (
                        ;
                        (void 0 === e || e-- > 0) && !(r = i.next()).done;

                      )
                        a.push(r.value);
                    } catch (t) {
                      o = { error: t };
                    } finally {
                      try {
                        r && !r.done && (n = i.return) && n.call(i);
                      } finally {
                        if (o) throw o.error;
                      }
                    }
                    return a;
                  })(o),
                  !1
                )
              );
            }),
            (t.prototype.bind = function (t, e) {
              return this._getContextManager().bind(t, e);
            }),
            (t.prototype._getContextManager = function () {
              return c(y) || b;
            }),
            (t.prototype.disable = function () {
              this._getContextManager().disable(), l(y, h.instance());
            }),
            t
          );
        })(),
        T = E.getInstance(),
        w = (function () {
          function t() {}
          return (
            (t.prototype.inject = function (t, e) {}),
            (t.prototype.extract = function (t, e) {
              return t;
            }),
            (t.prototype.fields = function () {
              return [];
            }),
            t
          );
        })(),
        S = {
          get: function (t, e) {
            if (null != t) return t[e];
          },
          keys: function (t) {
            return null == t ? [] : Object.keys(t);
          },
        },
        O = {
          set: function (t, e, n) {
            null != t && (t[e] = n);
          },
        },
        A = _("OpenTelemetry Baggage Key");
      function L(t) {
        return t.getValue(A) || void 0;
      }
      function R() {
        return L(E.getInstance().active());
      }
      function P(t, e) {
        return t.setValue(A, e);
      }
      function C(t) {
        return t.deleteValue(A);
      }
      var N = (function () {
          function t(t) {
            this._entries = t ? new Map(t) : new Map();
          }
          return (
            (t.prototype.getEntry = function (t) {
              var e = this._entries.get(t);
              if (e) return Object.assign({}, e);
            }),
            (t.prototype.getAllEntries = function () {
              return Array.from(this._entries.entries()).map(function (t) {
                var e = (function (t, e) {
                  var n = "function" == typeof Symbol && t[Symbol.iterator];
                  if (!n) return t;
                  var r,
                    o,
                    i = n.call(t),
                    a = [];
                  try {
                    for (; (void 0 === e || e-- > 0) && !(r = i.next()).done; )
                      a.push(r.value);
                  } catch (t) {
                    o = { error: t };
                  } finally {
                    try {
                      r && !r.done && (n = i.return) && n.call(i);
                    } finally {
                      if (o) throw o.error;
                    }
                  }
                  return a;
                })(t, 2);
                return [e[0], e[1]];
              });
            }),
            (t.prototype.setEntry = function (e, n) {
              var r = new t(this._entries);
              return r._entries.set(e, n), r;
            }),
            (t.prototype.removeEntry = function (e) {
              var n = new t(this._entries);
              return n._entries.delete(e), n;
            }),
            (t.prototype.removeEntries = function () {
              for (var e, n, r = [], o = 0; o < arguments.length; o++)
                r[o] = arguments[o];
              var i = new t(this._entries);
              try {
                for (
                  var a = (function (t) {
                      var e = "function" == typeof Symbol && Symbol.iterator,
                        n = e && t[e],
                        r = 0;
                      if (n) return n.call(t);
                      if (t && "number" == typeof t.length)
                        return {
                          next: function () {
                            return (
                              t && r >= t.length && (t = void 0),
                              { value: t && t[r++], done: !t }
                            );
                          },
                        };
                      throw new TypeError(
                        e
                          ? "Object is not iterable."
                          : "Symbol.iterator is not defined."
                      );
                    })(r),
                    s = a.next();
                  !s.done;
                  s = a.next()
                ) {
                  var u = s.value;
                  i._entries.delete(u);
                }
              } catch (t) {
                e = { error: t };
              } finally {
                try {
                  s && !s.done && (n = a.return) && n.call(a);
                } finally {
                  if (e) throw e.error;
                }
              }
              return i;
            }),
            (t.prototype.clear = function () {
              return new t();
            }),
            t
          );
        })(),
        x = Symbol("BaggageEntryMetadata"),
        I = h.instance();
      function D(t) {
        return void 0 === t && (t = {}), new N(new Map(Object.entries(t)));
      }
      var M,
        k = "propagation",
        U = new w(),
        j = (function () {
          function t() {
            (this.createBaggage = D),
              (this.getBaggage = L),
              (this.getActiveBaggage = R),
              (this.setBaggage = P),
              (this.deleteBaggage = C);
          }
          return (
            (t.getInstance = function () {
              return (
                this._instance || (this._instance = new t()), this._instance
              );
            }),
            (t.prototype.setGlobalPropagator = function (t) {
              return u(k, t, h.instance());
            }),
            (t.prototype.inject = function (t, e, n) {
              return (
                void 0 === n && (n = O),
                this._getGlobalPropagator().inject(t, e, n)
              );
            }),
            (t.prototype.extract = function (t, e, n) {
              return (
                void 0 === n && (n = S),
                this._getGlobalPropagator().extract(t, e, n)
              );
            }),
            (t.prototype.fields = function () {
              return this._getGlobalPropagator().fields();
            }),
            (t.prototype.disable = function () {
              l(k, h.instance());
            }),
            (t.prototype._getGlobalPropagator = function () {
              return c(k) || U;
            }),
            t
          );
        })().getInstance();
      !(function (t) {
        (t[(t.NONE = 0)] = "NONE"), (t[(t.SAMPLED = 1)] = "SAMPLED");
      })(M || (M = {}));
      var B = "0000000000000000",
        F = "00000000000000000000000000000000",
        H = { traceId: F, spanId: B, traceFlags: M.NONE },
        V = (function () {
          function t(t) {
            void 0 === t && (t = H), (this._spanContext = t);
          }
          return (
            (t.prototype.spanContext = function () {
              return this._spanContext;
            }),
            (t.prototype.setAttribute = function (t, e) {
              return this;
            }),
            (t.prototype.setAttributes = function (t) {
              return this;
            }),
            (t.prototype.addEvent = function (t, e) {
              return this;
            }),
            (t.prototype.addLink = function (t) {
              return this;
            }),
            (t.prototype.addLinks = function (t) {
              return this;
            }),
            (t.prototype.setStatus = function (t) {
              return this;
            }),
            (t.prototype.updateName = function (t) {
              return this;
            }),
            (t.prototype.end = function (t) {}),
            (t.prototype.isRecording = function () {
              return !1;
            }),
            (t.prototype.recordException = function (t, e) {}),
            t
          );
        })(),
        G = _("OpenTelemetry Context Key SPAN");
      function X(t) {
        return t.getValue(G) || void 0;
      }
      function $() {
        return X(E.getInstance().active());
      }
      function z(t, e) {
        return t.setValue(G, e);
      }
      function q(t) {
        return t.deleteValue(G);
      }
      function K(t, e) {
        return z(t, new V(e));
      }
      function W(t) {
        var e;
        return null === (e = X(t)) || void 0 === e ? void 0 : e.spanContext();
      }
      var Z = /^([0-9a-f]{32})$/i,
        Y = /^[0-9a-f]{16}$/i;
      function Q(t) {
        return Z.test(t) && t !== F;
      }
      function J(t) {
        return Q(t.traceId) && ((e = t.spanId), Y.test(e) && e !== B);
        var e;
      }
      function tt(t) {
        return new V(t);
      }
      var et,
        nt = E.getInstance(),
        rt = (function () {
          function t() {}
          return (
            (t.prototype.startSpan = function (t, e, n) {
              if (
                (void 0 === n && (n = nt.active()),
                Boolean(null == e ? void 0 : e.root))
              )
                return new V();
              var r,
                o = n && W(n);
              return "object" == typeof (r = o) &&
                "string" == typeof r.spanId &&
                "string" == typeof r.traceId &&
                "number" == typeof r.traceFlags &&
                J(o)
                ? new V(o)
                : new V();
            }),
            (t.prototype.startActiveSpan = function (t, e, n, r) {
              var o, i, a;
              if (!(arguments.length < 2)) {
                2 === arguments.length
                  ? (a = e)
                  : 3 === arguments.length
                  ? ((o = e), (a = n))
                  : ((o = e), (i = n), (a = r));
                var s = null != i ? i : nt.active(),
                  u = this.startSpan(t, o, s),
                  c = z(s, u);
                return nt.with(c, a, void 0, u);
              }
            }),
            t
          );
        })(),
        ot = new rt(),
        it = (function () {
          function t(t, e, n, r) {
            (this._provider = t),
              (this.name = e),
              (this.version = n),
              (this.options = r);
          }
          return (
            (t.prototype.startSpan = function (t, e, n) {
              return this._getTracer().startSpan(t, e, n);
            }),
            (t.prototype.startActiveSpan = function (t, e, n, r) {
              var o = this._getTracer();
              return Reflect.apply(o.startActiveSpan, o, arguments);
            }),
            (t.prototype._getTracer = function () {
              if (this._delegate) return this._delegate;
              var t = this._provider.getDelegateTracer(
                this.name,
                this.version,
                this.options
              );
              return t ? ((this._delegate = t), this._delegate) : ot;
            }),
            t
          );
        })(),
        at = new ((function () {
          function t() {}
          return (
            (t.prototype.getTracer = function (t, e, n) {
              return new rt();
            }),
            t
          );
        })())(),
        st = (function () {
          function t() {}
          return (
            (t.prototype.getTracer = function (t, e, n) {
              var r;
              return null !== (r = this.getDelegateTracer(t, e, n)) &&
                void 0 !== r
                ? r
                : new it(this, t, e, n);
            }),
            (t.prototype.getDelegate = function () {
              var t;
              return null !== (t = this._delegate) && void 0 !== t ? t : at;
            }),
            (t.prototype.setDelegate = function (t) {
              this._delegate = t;
            }),
            (t.prototype.getDelegateTracer = function (t, e, n) {
              var r;
              return null === (r = this._delegate) || void 0 === r
                ? void 0
                : r.getTracer(t, e, n);
            }),
            t
          );
        })(),
        ut = "trace",
        ct = (function () {
          function t() {
            (this._proxyTracerProvider = new st()),
              (this.wrapSpanContext = tt),
              (this.isSpanContextValid = J),
              (this.deleteSpan = q),
              (this.getSpan = X),
              (this.getActiveSpan = $),
              (this.getSpanContext = W),
              (this.setSpan = z),
              (this.setSpanContext = K);
          }
          return (
            (t.getInstance = function () {
              return (
                this._instance || (this._instance = new t()), this._instance
              );
            }),
            (t.prototype.setGlobalTracerProvider = function (t) {
              var e = u(ut, this._proxyTracerProvider, h.instance());
              return e && this._proxyTracerProvider.setDelegate(t), e;
            }),
            (t.prototype.getTracerProvider = function () {
              return c(ut) || this._proxyTracerProvider;
            }),
            (t.prototype.getTracer = function (t, e) {
              return this.getTracerProvider().getTracer(t, e);
            }),
            (t.prototype.disable = function () {
              l(ut, h.instance()), (this._proxyTracerProvider = new st());
            }),
            t
          );
        })().getInstance(),
        lt = performance,
        pt = _("OpenTelemetry SDK Context Key SUPPRESS_TRACING"),
        ft = "[_0-9a-z-*/]",
        dt = new RegExp(
          "^(?:[a-z]" +
            ft +
            "{0,255}|[a-z0-9]" +
            ft +
            "{0,240}@[a-z]" +
            ft +
            "{0,13})$"
        ),
        ht = /^[ -~]{0,255}[!-~]$/,
        vt = /,|=/,
        _t = (function () {
          function t(t) {
            (this._internalState = new Map()), t && this._parse(t);
          }
          return (
            (t.prototype.set = function (t, e) {
              var n = this._clone();
              return (
                n._internalState.has(t) && n._internalState.delete(t),
                n._internalState.set(t, e),
                n
              );
            }),
            (t.prototype.unset = function (t) {
              var e = this._clone();
              return e._internalState.delete(t), e;
            }),
            (t.prototype.get = function (t) {
              return this._internalState.get(t);
            }),
            (t.prototype.serialize = function () {
              var t = this;
              return this._keys()
                .reduce(function (e, n) {
                  return e.push(n + "=" + t.get(n)), e;
                }, [])
                .join(",");
            }),
            (t.prototype._parse = function (t) {
              t.length > 512 ||
                ((this._internalState = t
                  .split(",")
                  .reverse()
                  .reduce(function (t, e) {
                    var n = e.trim(),
                      r = n.indexOf("=");
                    if (-1 !== r) {
                      var o = n.slice(0, r),
                        i = n.slice(r + 1, e.length);
                      (function (t) {
                        return dt.test(t);
                      })(o) &&
                        (function (t) {
                          return ht.test(t) && !vt.test(t);
                        })(i) &&
                        t.set(o, i);
                    }
                    return t;
                  }, new Map())),
                this._internalState.size > 32 &&
                  (this._internalState = new Map(
                    Array.from(this._internalState.entries())
                      .reverse()
                      .slice(0, 32)
                  )));
            }),
            (t.prototype._keys = function () {
              return Array.from(this._internalState.keys()).reverse();
            }),
            (t.prototype._clone = function () {
              var e = new t();
              return (e._internalState = new Map(this._internalState)), e;
            }),
            t
          );
        })(),
        mt = "traceparent",
        gt = "tracestate",
        yt = new RegExp(
          "^\\s?((?!ff)[\\da-f]{2})-((?![0]{32})[\\da-f]{32})-((?![0]{16})[\\da-f]{16})-([\\da-f]{2})(-.*)?\\s?$"
        );
      !(function () {
        function t() {}
        (t.prototype.inject = function (t, e, n) {
          var r = ct.getSpanContext(t);
          if (
            r &&
            !(function (t) {
              return !0 === t.getValue(pt);
            })(t) &&
            J(r)
          ) {
            var o =
              "00-" +
              r.traceId +
              "-" +
              r.spanId +
              "-0" +
              Number(r.traceFlags || M.NONE).toString(16);
            n.set(e, mt, o),
              r.traceState && n.set(e, gt, r.traceState.serialize());
          }
        }),
          (t.prototype.extract = function (t, e, n) {
            var r = n.get(e, mt);
            if (!r) return t;
            var o = Array.isArray(r) ? r[0] : r;
            if ("string" != typeof o) return t;
            var i = (function (t) {
              var e = yt.exec(t);
              return e
                ? "00" === e[1] && e[5]
                  ? null
                  : {
                      traceId: e[2],
                      spanId: e[3],
                      traceFlags: parseInt(e[4], 16),
                    }
                : null;
            })(o);
            if (!i) return t;
            i.isRemote = !0;
            var a = n.get(e, gt);
            if (a) {
              var s = Array.isArray(a) ? a.join(",") : a;
              i.traceState = new _t("string" == typeof s ? s : void 0);
            }
            return ct.setSpanContext(t, i);
          }),
          (t.prototype.fields = function () {
            return [mt, gt];
          });
      })(),
        (function (t) {
          (t.CONNECT_END = "connectEnd"),
            (t.CONNECT_START = "connectStart"),
            (t.DECODED_BODY_SIZE = "decodedBodySize"),
            (t.DOM_COMPLETE = "domComplete"),
            (t.DOM_CONTENT_LOADED_EVENT_END = "domContentLoadedEventEnd"),
            (t.DOM_CONTENT_LOADED_EVENT_START = "domContentLoadedEventStart"),
            (t.DOM_INTERACTIVE = "domInteractive"),
            (t.DOMAIN_LOOKUP_END = "domainLookupEnd"),
            (t.DOMAIN_LOOKUP_START = "domainLookupStart"),
            (t.ENCODED_BODY_SIZE = "encodedBodySize"),
            (t.FETCH_START = "fetchStart"),
            (t.LOAD_EVENT_END = "loadEventEnd"),
            (t.LOAD_EVENT_START = "loadEventStart"),
            (t.NAVIGATION_START = "navigationStart"),
            (t.REDIRECT_END = "redirectEnd"),
            (t.REDIRECT_START = "redirectStart"),
            (t.REQUEST_START = "requestStart"),
            (t.RESPONSE_END = "responseEnd"),
            (t.RESPONSE_START = "responseStart"),
            (t.SECURE_CONNECTION_START = "secureConnectionStart"),
            (t.UNLOAD_EVENT_END = "unloadEventEnd"),
            (t.UNLOAD_EVENT_START = "unloadEventStart");
        })(et || (et = {}));
      function bt(t, e) {
        return e in t;
      }
      function Et(t, e, n, r) {
        var o = void 0,
          i = void 0;
        bt(n, e) && "number" == typeof n[e] && (o = n[e]);
        var a = r || et.FETCH_START;
        if (
          (bt(n, a) && "number" == typeof n[a] && (i = n[a]),
          void 0 !== o && void 0 !== i && o >= i)
        )
          return t.addEvent(e, o), t;
      }
      function Tt(t, e) {
        Et(t, et.FETCH_START, e),
          Et(t, et.DOMAIN_LOOKUP_START, e),
          Et(t, et.DOMAIN_LOOKUP_END, e),
          Et(t, et.CONNECT_START, e),
          bt(e, "name") &&
            e.name.startsWith("https:") &&
            Et(t, et.SECURE_CONNECTION_START, e),
          Et(t, et.CONNECT_END, e),
          Et(t, et.REQUEST_START, e),
          Et(t, et.RESPONSE_START, e),
          Et(t, et.RESPONSE_END, e);
        var n = e[et.ENCODED_BODY_SIZE];
        void 0 !== n && t.setAttribute("http.response_content_length", n);
        var r = e[et.DECODED_BODY_SIZE];
        void 0 !== r &&
          n !== r &&
          t.setAttribute("http.response_content_length_uncompressed", r);
      }
      function wt(t, e, n) {
        var r, o;
        try {
          o = t();
        } catch (t) {
          r = t;
        } finally {
          if ((e(r, o), r && !n)) throw r;
          return o;
        }
      }
      function St(t) {
        return (
          "function" == typeof t &&
          "function" == typeof t.__original &&
          "function" == typeof t.__unwrap &&
          !0 === t.__wrapped
        );
      }
      var Ot,
        At,
        Lt =
          ((Ot = function (t, e) {
            return (
              (Ot =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (t, e) {
                    t.__proto__ = e;
                  }) ||
                function (t, e) {
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                }),
              Ot(t, e)
            );
          }),
          function (t, e) {
            if ("function" != typeof e && null !== e)
              throw new TypeError(
                "Class extends value " +
                  String(e) +
                  " is not a constructor or null"
              );
            function n() {
              this.constructor = t;
            }
            Ot(t, e),
              (t.prototype =
                null === e
                  ? Object.create(e)
                  : ((n.prototype = e.prototype), new n()));
          }),
        Rt = (function () {
          function t() {}
          return (
            (t.prototype.createGauge = function (t, e) {
              return Ft;
            }),
            (t.prototype.createHistogram = function (t, e) {
              return Ht;
            }),
            (t.prototype.createCounter = function (t, e) {
              return Bt;
            }),
            (t.prototype.createUpDownCounter = function (t, e) {
              return Vt;
            }),
            (t.prototype.createObservableGauge = function (t, e) {
              return Xt;
            }),
            (t.prototype.createObservableCounter = function (t, e) {
              return Gt;
            }),
            (t.prototype.createObservableUpDownCounter = function (t, e) {
              return $t;
            }),
            (t.prototype.addBatchObservableCallback = function (t, e) {}),
            (t.prototype.removeBatchObservableCallback = function (t) {}),
            t
          );
        })(),
        Pt = function () {},
        Ct = (function (t) {
          function e() {
            return (null !== t && t.apply(this, arguments)) || this;
          }
          return Lt(e, t), (e.prototype.add = function (t, e) {}), e;
        })(Pt),
        Nt = (function (t) {
          function e() {
            return (null !== t && t.apply(this, arguments)) || this;
          }
          return Lt(e, t), (e.prototype.add = function (t, e) {}), e;
        })(Pt),
        xt = (function (t) {
          function e() {
            return (null !== t && t.apply(this, arguments)) || this;
          }
          return Lt(e, t), (e.prototype.record = function (t, e) {}), e;
        })(Pt),
        It = (function (t) {
          function e() {
            return (null !== t && t.apply(this, arguments)) || this;
          }
          return Lt(e, t), (e.prototype.record = function (t, e) {}), e;
        })(Pt),
        Dt = (function () {
          function t() {}
          return (
            (t.prototype.addCallback = function (t) {}),
            (t.prototype.removeCallback = function (t) {}),
            t
          );
        })(),
        Mt = (function (t) {
          function e() {
            return (null !== t && t.apply(this, arguments)) || this;
          }
          return Lt(e, t), e;
        })(Dt),
        kt = (function (t) {
          function e() {
            return (null !== t && t.apply(this, arguments)) || this;
          }
          return Lt(e, t), e;
        })(Dt),
        Ut = (function (t) {
          function e() {
            return (null !== t && t.apply(this, arguments)) || this;
          }
          return Lt(e, t), e;
        })(Dt),
        jt = new Rt(),
        Bt = new Ct(),
        Ft = new xt(),
        Ht = new It(),
        Vt = new Nt(),
        Gt = new Mt(),
        Xt = new kt(),
        $t = new Ut(),
        zt = new ((function () {
          function t() {}
          return (
            (t.prototype.getMeter = function (t, e, n) {
              return jt;
            }),
            t
          );
        })())(),
        qt = "metrics",
        Kt = (function () {
          function t() {}
          return (
            (t.getInstance = function () {
              return (
                this._instance || (this._instance = new t()), this._instance
              );
            }),
            (t.prototype.setGlobalMeterProvider = function (t) {
              return u(qt, t, h.instance());
            }),
            (t.prototype.getMeterProvider = function () {
              return c(qt) || zt;
            }),
            (t.prototype.getMeter = function (t, e, n) {
              return this.getMeterProvider().getMeter(t, e, n);
            }),
            (t.prototype.disable = function () {
              l(qt, h.instance());
            }),
            t
          );
        })().getInstance(),
        Wt =
          "object" == typeof globalThis
            ? globalThis
            : "object" == typeof self
            ? self
            : "object" == typeof window
            ? window
            : "object" == typeof n.g
            ? n.g
            : {},
        Zt = Symbol.for("io.opentelemetry.js.api.logs"),
        Yt = Wt,
        Qt = (function () {
          function t() {}
          return (t.prototype.emit = function (t) {}), t;
        })(),
        Jt = new Qt(),
        te = new ((function () {
          function t() {}
          return (
            (t.prototype.getLogger = function (t, e, n) {
              return new Qt();
            }),
            t
          );
        })())(),
        ee = (function () {
          function t(t, e, n, r) {
            (this._provider = t),
              (this.name = e),
              (this.version = n),
              (this.options = r);
          }
          return (
            (t.prototype.emit = function (t) {
              this._getLogger().emit(t);
            }),
            (t.prototype._getLogger = function () {
              if (this._delegate) return this._delegate;
              var t = this._provider.getDelegateLogger(
                this.name,
                this.version,
                this.options
              );
              return t ? ((this._delegate = t), this._delegate) : Jt;
            }),
            t
          );
        })(),
        ne = (function () {
          function t() {}
          return (
            (t.prototype.getLogger = function (t, e, n) {
              var r;
              return null !== (r = this.getDelegateLogger(t, e, n)) &&
                void 0 !== r
                ? r
                : new ee(this, t, e, n);
            }),
            (t.prototype.getDelegate = function () {
              var t;
              return null !== (t = this._delegate) && void 0 !== t ? t : te;
            }),
            (t.prototype.setDelegate = function (t) {
              this._delegate = t;
            }),
            (t.prototype.getDelegateLogger = function (t, e, n) {
              var r;
              return null === (r = this._delegate) || void 0 === r
                ? void 0
                : r.getLogger(t, e, n);
            }),
            t
          );
        })(),
        re = (function () {
          function t() {
            this._proxyLoggerProvider = new ne();
          }
          return (
            (t.getInstance = function () {
              return (
                this._instance || (this._instance = new t()), this._instance
              );
            }),
            (t.prototype.setGlobalLoggerProvider = function (t) {
              return Yt[Zt]
                ? this.getLoggerProvider()
                : ((Yt[Zt] =
                    ((e = t),
                    (n = te),
                    function (t) {
                      return 1 === t ? e : n;
                    })),
                  this._proxyLoggerProvider.setDelegate(t),
                  t);
              var e, n;
            }),
            (t.prototype.getLoggerProvider = function () {
              var t, e;
              return null !==
                (e =
                  null === (t = Yt[Zt]) || void 0 === t
                    ? void 0
                    : t.call(Yt, 1)) && void 0 !== e
                ? e
                : this._proxyLoggerProvider;
            }),
            (t.prototype.getLogger = function (t, e, n) {
              return this.getLoggerProvider().getLogger(t, e, n);
            }),
            (t.prototype.disable = function () {
              delete Yt[Zt], (this._proxyLoggerProvider = new ne());
            }),
            t
          );
        })(),
        oe = re.getInstance(),
        ie = n(132),
        ae = function () {
          return (
            (ae =
              Object.assign ||
              function (t) {
                for (var e, n = 1, r = arguments.length; n < r; n++)
                  for (var o in (e = arguments[n]))
                    Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
                return t;
              }),
            ae.apply(this, arguments)
          );
        },
        se = (function () {
          function t(t, e, n) {
            (this.instrumentationName = t),
              (this.instrumentationVersion = e),
              (this._config = {}),
              (this._wrap = ie.wrap),
              (this._unwrap = ie.unwrap),
              (this._massWrap = ie.massWrap),
              (this._massUnwrap = ie.massUnwrap),
              this.setConfig(n),
              (this._diag = v.createComponentLogger({ namespace: t })),
              (this._tracer = ct.getTracer(t, e)),
              (this._meter = Kt.getMeter(t, e)),
              (this._logger = oe.getLogger(t, e)),
              this._updateMetricInstruments();
          }
          return (
            Object.defineProperty(t.prototype, "meter", {
              get: function () {
                return this._meter;
              },
              enumerable: !1,
              configurable: !0,
            }),
            (t.prototype.setMeterProvider = function (t) {
              (this._meter = t.getMeter(
                this.instrumentationName,
                this.instrumentationVersion
              )),
                this._updateMetricInstruments();
            }),
            Object.defineProperty(t.prototype, "logger", {
              get: function () {
                return this._logger;
              },
              enumerable: !1,
              configurable: !0,
            }),
            (t.prototype.setLoggerProvider = function (t) {
              this._logger = t.getLogger(
                this.instrumentationName,
                this.instrumentationVersion
              );
            }),
            (t.prototype.getModuleDefinitions = function () {
              var t,
                e = null !== (t = this.init()) && void 0 !== t ? t : [];
              return Array.isArray(e) ? e : [e];
            }),
            (t.prototype._updateMetricInstruments = function () {}),
            (t.prototype.getConfig = function () {
              return this._config;
            }),
            (t.prototype.setConfig = function (t) {
              this._config = ae({ enabled: !0 }, t);
            }),
            (t.prototype.setTracerProvider = function (t) {
              this._tracer = t.getTracer(
                this.instrumentationName,
                this.instrumentationVersion
              );
            }),
            Object.defineProperty(t.prototype, "tracer", {
              get: function () {
                return this._tracer;
              },
              enumerable: !1,
              configurable: !0,
            }),
            (t.prototype._runSpanCustomizationHook = function (t, e, n, r) {
              if (t)
                try {
                  t(n, r);
                } catch (t) {
                  this._diag.error(
                    "Error running span customization hook due to exception in handler",
                    { triggerName: e },
                    t
                  );
                }
            }),
            t
          );
        })(),
        ue = (function () {
          var t = function (e, n) {
            return (
              (t =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (t, e) {
                    t.__proto__ = e;
                  }) ||
                function (t, e) {
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                }),
              t(e, n)
            );
          };
          return function (e, n) {
            if ("function" != typeof n && null !== n)
              throw new TypeError(
                "Class extends value " +
                  String(n) +
                  " is not a constructor or null"
              );
            function r() {
              this.constructor = e;
            }
            t(e, n),
              (e.prototype =
                null === n
                  ? Object.create(n)
                  : ((r.prototype = n.prototype), new r()));
          };
        })(),
        ce = (function (t) {
          function e(e, n, r) {
            var o = t.call(this, e, n, r) || this;
            return o._config.enabled && o.enable(), o;
          }
          return ue(e, t), e;
        })(se);
      !(function (t) {
        (t.DOCUMENT_LOAD = "documentLoad"),
          (t.DOCUMENT_FETCH = "documentFetch"),
          (t.RESOURCE_FETCH = "resourceFetch");
      })(At || (At = {}));
      var le,
        pe = "exception.type",
        fe = "exception.message",
        de = "exception.stacktrace",
        he = "http.method",
        ve = "http.url",
        _e = "http.host",
        me = "http.scheme",
        ge = "http.status_code",
        ye = "http.user_agent";
      !(function (t) {
        (t.FIRST_PAINT = "firstPaint"),
          (t.FIRST_CONTENTFUL_PAINT = "firstContentfulPaint");
      })(le || (le = {}));
      var be,
        Ee = {
          "first-paint": le.FIRST_PAINT,
          "first-contentful-paint": le.FIRST_CONTENTFUL_PAINT,
        },
        Te = (function () {
          var t = function (e, n) {
            return (
              (t =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (t, e) {
                    t.__proto__ = e;
                  }) ||
                function (t, e) {
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                }),
              t(e, n)
            );
          };
          return function (e, n) {
            if ("function" != typeof n && null !== n)
              throw new TypeError(
                "Class extends value " +
                  String(n) +
                  " is not a constructor or null"
              );
            function r() {
              this.constructor = e;
            }
            t(e, n),
              (e.prototype =
                null === n
                  ? Object.create(n)
                  : ((r.prototype = n.prototype), new r()));
          };
        })(),
        we = (function (t) {
          function e(e) {
            void 0 === e && (e = {});
            var n =
              t.call(
                this,
                "@opentelemetry/instrumentation-document-load",
                "0.41.0",
                e
              ) || this;
            return (
              (n.component = "document-load"),
              (n.version = "1"),
              (n.moduleName = n.component),
              n
            );
          }
          return (
            Te(e, t),
            (e.prototype.init = function () {}),
            (e.prototype._onDocumentLoaded = function () {
              var t = this;
              window.setTimeout(function () {
                t._collectPerformance();
              });
            }),
            (e.prototype._addResourcesSpans = function (t) {
              var e,
                n,
                r = this,
                o =
                  null === (n = (e = lt).getEntriesByType) || void 0 === n
                    ? void 0
                    : n.call(e, "resource");
              o &&
                o.forEach(function (e) {
                  r._initResourceSpan(e, t);
                });
            }),
            (e.prototype._collectPerformance = function () {
              var t = this,
                e = Array.from(document.getElementsByTagName("meta")).find(
                  function (t) {
                    return t.getAttribute("name") === mt;
                  }
                ),
                n = (function () {
                  var t,
                    e,
                    n = {},
                    r =
                      null === (e = (t = lt).getEntriesByType) || void 0 === e
                        ? void 0
                        : e.call(t, "navigation")[0];
                  if (r)
                    Object.values(et).forEach(function (t) {
                      if (bt(r, t)) {
                        var e = r[t];
                        "number" == typeof e && (n[t] = e);
                      }
                    });
                  else {
                    var o = lt.timing;
                    o &&
                      Object.values(et).forEach(function (t) {
                        if (bt(o, t)) {
                          var e = o[t];
                          "number" == typeof e && (n[t] = e);
                        }
                      });
                  }
                  return n;
                })(),
                r = (e && e.content) || "";
              T.with(j.extract(m, { traceparent: r }), function () {
                var e,
                  r = t._startSpan(At.DOCUMENT_LOAD, et.FETCH_START, n);
                r &&
                  (T.with(ct.setSpan(T.active(), r), function () {
                    var e = t._startSpan(At.DOCUMENT_FETCH, et.FETCH_START, n);
                    e &&
                      (e.setAttribute(ve, location.href),
                      T.with(ct.setSpan(T.active(), e), function () {
                        var r;
                        t.getConfig().ignoreNetworkEvents || Tt(e, n),
                          t._addCustomAttributesOnSpan(
                            e,
                            null ===
                              (r = t.getConfig().applyCustomAttributesOnSpan) ||
                              void 0 === r
                              ? void 0
                              : r.documentFetch
                          ),
                          t._endSpan(e, et.RESPONSE_END, n);
                      }));
                  }),
                  r.setAttribute(ve, location.href),
                  r.setAttribute(ye, navigator.userAgent),
                  t._addResourcesSpans(r),
                  t.getConfig().ignoreNetworkEvents ||
                    (Et(r, et.FETCH_START, n),
                    Et(r, et.UNLOAD_EVENT_START, n),
                    Et(r, et.UNLOAD_EVENT_END, n),
                    Et(r, et.DOM_INTERACTIVE, n),
                    Et(r, et.DOM_CONTENT_LOADED_EVENT_START, n),
                    Et(r, et.DOM_CONTENT_LOADED_EVENT_END, n),
                    Et(r, et.DOM_COMPLETE, n),
                    Et(r, et.LOAD_EVENT_START, n),
                    Et(r, et.LOAD_EVENT_END, n)),
                  t.getConfig().ignorePerformancePaintEvents ||
                    (function (t) {
                      var e,
                        n,
                        r =
                          null === (n = (e = lt).getEntriesByType) ||
                          void 0 === n
                            ? void 0
                            : n.call(e, "paint");
                      r &&
                        r.forEach(function (e) {
                          var n = e.name,
                            r = e.startTime;
                          bt(Ee, n) && t.addEvent(Ee[n], r);
                        });
                    })(r),
                  t._addCustomAttributesOnSpan(
                    r,
                    null === (e = t.getConfig().applyCustomAttributesOnSpan) ||
                      void 0 === e
                      ? void 0
                      : e.documentLoad
                  ),
                  t._endSpan(r, et.LOAD_EVENT_END, n));
              });
            }),
            (e.prototype._endSpan = function (t, e, n) {
              t && (bt(n, e) ? t.end(n[e]) : t.end());
            }),
            (e.prototype._initResourceSpan = function (t, e) {
              var n,
                r = this._startSpan(At.RESOURCE_FETCH, et.FETCH_START, t, e);
              r &&
                (r.setAttribute(ve, t.name),
                this.getConfig().ignoreNetworkEvents || Tt(r, t),
                this._addCustomAttributesOnResourceSpan(
                  r,
                  t,
                  null === (n = this.getConfig().applyCustomAttributesOnSpan) ||
                    void 0 === n
                    ? void 0
                    : n.resourceFetch
                ),
                this._endSpan(r, et.RESPONSE_END, t));
            }),
            (e.prototype._startSpan = function (t, e, n, r) {
              if (bt(n, e) && "number" == typeof n[e])
                return this.tracer.startSpan(
                  t,
                  { startTime: n[e] },
                  r ? ct.setSpan(T.active(), r) : void 0
                );
            }),
            (e.prototype._waitForPageLoad = function () {
              "complete" === window.document.readyState
                ? this._onDocumentLoaded()
                : ((this._onDocumentLoaded = this._onDocumentLoaded.bind(this)),
                  window.addEventListener("load", this._onDocumentLoaded));
            }),
            (e.prototype._addCustomAttributesOnSpan = function (t, e) {
              var n = this;
              e &&
                wt(
                  function () {
                    return e(t);
                  },
                  function (t) {
                    t && n._diag.error("addCustomAttributesOnSpan", t);
                  },
                  !0
                );
            }),
            (e.prototype._addCustomAttributesOnResourceSpan = function (
              t,
              e,
              n
            ) {
              var r = this;
              n &&
                wt(
                  function () {
                    return n(t, e);
                  },
                  function (t) {
                    t && r._diag.error("addCustomAttributesOnResourceSpan", t);
                  },
                  !0
                );
            }),
            (e.prototype.enable = function () {
              window.removeEventListener("load", this._onDocumentLoaded),
                this._waitForPageLoad();
            }),
            (e.prototype.disable = function () {
              window.removeEventListener("load", this._onDocumentLoaded);
            }),
            e
          );
        })(ce);
      !(function (t) {
        (t[(t.INTERNAL = 0)] = "INTERNAL"),
          (t[(t.SERVER = 1)] = "SERVER"),
          (t[(t.CLIENT = 2)] = "CLIENT"),
          (t[(t.PRODUCER = 3)] = "PRODUCER"),
          (t[(t.CONSUMER = 4)] = "CONSUMER");
      })(be || (be = {}));
      function Se(t, e) {
        return "string" == typeof e ? t === e : !!t.match(e);
      }
      function Oe(t, e) {
        var n, r;
        if (!e) return !1;
        try {
          for (
            var o = (function (t) {
                var e = "function" == typeof Symbol && Symbol.iterator,
                  n = e && t[e],
                  r = 0;
                if (n) return n.call(t);
                if (t && "number" == typeof t.length)
                  return {
                    next: function () {
                      return (
                        t && r >= t.length && (t = void 0),
                        { value: t && t[r++], done: !t }
                      );
                    },
                  };
                throw new TypeError(
                  e
                    ? "Object is not iterable."
                    : "Symbol.iterator is not defined."
                );
              })(e),
              i = o.next();
            !i.done;
            i = o.next()
          )
            if (Se(t, i.value)) return !0;
        } catch (t) {
          n = { error: t };
        } finally {
          try {
            i && !i.done && (r = o.return) && r.call(o);
          } finally {
            if (n) throw n.error;
          }
        }
        return !1;
      }
      var Ae,
        Le,
        Re,
        Pe = performance,
        Ce = Math.pow(10, 6),
        Ne = Math.pow(10, 9);
      function xe(t) {
        var e = t / 1e3;
        return [Math.trunc(e), Math.round((t % 1e3) * Ce)];
      }
      function Ie() {
        var t = Pe.timeOrigin;
        if ("number" != typeof t) {
          var e = Pe;
          t = e.timing && e.timing.fetchStart;
        }
        return t;
      }
      function De(t) {
        return Be(xe(Ie()), xe("number" == typeof t ? t : Pe.now()));
      }
      function Me(t) {
        if (Ue(t)) return t;
        if ("number" == typeof t) return t < Ie() ? De(t) : xe(t);
        if (t instanceof Date) return xe(t.getTime());
        throw TypeError("Invalid input type");
      }
      function ke(t) {
        return t[0] * Ne + t[1];
      }
      function Ue(t) {
        return (
          Array.isArray(t) &&
          2 === t.length &&
          "number" == typeof t[0] &&
          "number" == typeof t[1]
        );
      }
      function je(t) {
        return Ue(t) || "number" == typeof t || t instanceof Date;
      }
      function Be(t, e) {
        var n = [t[0] + e[0], t[1] + e[1]];
        return n[1] >= Ne && ((n[1] -= Ne), (n[0] += 1)), n;
      }
      function Fe(t, e) {
        return e in t;
      }
      function He(t, e, n, r) {
        var o = void 0,
          i = void 0;
        Fe(n, e) && "number" == typeof n[e] && (o = n[e]);
        var a = r || Ae.FETCH_START;
        if (
          (Fe(n, a) && "number" == typeof n[a] && (i = n[a]),
          void 0 !== o && void 0 !== i && o >= i)
        )
          return t.addEvent(e, o), t;
      }
      function Ve(t, e) {
        He(t, Ae.FETCH_START, e),
          He(t, Ae.DOMAIN_LOOKUP_START, e),
          He(t, Ae.DOMAIN_LOOKUP_END, e),
          He(t, Ae.CONNECT_START, e),
          Fe(e, "name") &&
            e.name.startsWith("https:") &&
            He(t, Ae.SECURE_CONNECTION_START, e),
          He(t, Ae.CONNECT_END, e),
          He(t, Ae.REQUEST_START, e),
          He(t, Ae.RESPONSE_START, e),
          He(t, Ae.RESPONSE_END, e);
        var n = e[Ae.ENCODED_BODY_SIZE];
        void 0 !== n && t.setAttribute("http.response_content_length", n);
        var r = e[Ae.DECODED_BODY_SIZE];
        void 0 !== r &&
          n !== r &&
          t.setAttribute("http.response_content_length_uncompressed", r);
      }
      function Ge() {
        return "undefined" != typeof location ? location.origin : void 0;
      }
      function Xe(t, e, n, r, o, i) {
        void 0 === o && (o = new WeakSet());
        var a = $e(t),
          s = (function (t, e, n, r, o, i) {
            var a = ke(e),
              s = ke(n),
              u = r.filter(function (e) {
                var n = ke(Me(e[Ae.FETCH_START])),
                  r = ke(Me(e[Ae.RESPONSE_END]));
                return (
                  e.initiatorType.toLowerCase() === (i || "xmlhttprequest") &&
                  e.name === t &&
                  n >= a &&
                  r <= s
                );
              });
            return (
              u.length > 0 &&
                (u = u.filter(function (t) {
                  return !o.has(t);
                })),
              u
            );
          })((t = a.toString()), e, n, r, o, i);
        if (0 === s.length) return { mainRequest: void 0 };
        if (1 === s.length) return { mainRequest: s[0] };
        var u = (function (t) {
          return t.slice().sort(function (t, e) {
            var n = t[Ae.FETCH_START],
              r = e[Ae.FETCH_START];
            return n > r ? 1 : n < r ? -1 : 0;
          });
        })(s);
        if (a.origin !== Ge() && u.length > 1) {
          var c = u[0],
            l = (function (t, e, n) {
              for (
                var r, o = ke(n), i = ke(Me(e)), a = t[1], s = t.length, u = 1;
                u < s;
                u++
              ) {
                var c = t[u],
                  l = ke(Me(c[Ae.FETCH_START])),
                  p = o - ke(Me(c[Ae.RESPONSE_END]));
                l >= i && (!r || p < r) && ((r = p), (a = c));
              }
              return a;
            })(u, c[Ae.RESPONSE_END], n),
            p = c[Ae.RESPONSE_END];
          return (
            l[Ae.FETCH_START] < p && ((l = c), (c = void 0)),
            { corsPreFlightRequest: c, mainRequest: l }
          );
        }
        return { mainRequest: s[0] };
      }
      function $e(t) {
        if ("function" == typeof URL)
          return new URL(
            t,
            "undefined" != typeof document
              ? document.baseURI
              : "undefined" != typeof location
              ? location.href
              : void 0
          );
        var e = (Le || (Le = document.createElement("a")), Le);
        return (e.href = t), e;
      }
      function ze(t, e) {
        var n = e || [];
        return (
          ("string" == typeof n || n instanceof RegExp) && (n = [n]),
          $e(t).origin === Ge() ||
            n.some(function (e) {
              return Se(t, e);
            })
        );
      }
      !(function (t) {
        (t.CONNECT_END = "connectEnd"),
          (t.CONNECT_START = "connectStart"),
          (t.DECODED_BODY_SIZE = "decodedBodySize"),
          (t.DOM_COMPLETE = "domComplete"),
          (t.DOM_CONTENT_LOADED_EVENT_END = "domContentLoadedEventEnd"),
          (t.DOM_CONTENT_LOADED_EVENT_START = "domContentLoadedEventStart"),
          (t.DOM_INTERACTIVE = "domInteractive"),
          (t.DOMAIN_LOOKUP_END = "domainLookupEnd"),
          (t.DOMAIN_LOOKUP_START = "domainLookupStart"),
          (t.ENCODED_BODY_SIZE = "encodedBodySize"),
          (t.FETCH_START = "fetchStart"),
          (t.LOAD_EVENT_END = "loadEventEnd"),
          (t.LOAD_EVENT_START = "loadEventStart"),
          (t.NAVIGATION_START = "navigationStart"),
          (t.REDIRECT_END = "redirectEnd"),
          (t.REDIRECT_START = "redirectStart"),
          (t.REQUEST_START = "requestStart"),
          (t.RESPONSE_END = "responseEnd"),
          (t.RESPONSE_START = "responseStart"),
          (t.SECURE_CONNECTION_START = "secureConnectionStart"),
          (t.UNLOAD_EVENT_END = "unloadEventEnd"),
          (t.UNLOAD_EVENT_START = "unloadEventStart");
      })(Ae || (Ae = {})),
        (function (t) {
          (t.COMPONENT = "component"),
            (t.HTTP_ERROR_NAME = "http.error_name"),
            (t.HTTP_STATUS_TEXT = "http.status_text");
        })(Re || (Re = {}));
      var qe,
        Ke,
        We = "0.54.2",
        Ze =
          "object" == typeof globalThis
            ? globalThis
            : "object" == typeof self
            ? self
            : "object" == typeof window
            ? window
            : "object" == typeof n.g
            ? n.g
            : {},
        Ye = (function () {
          var t = function (e, n) {
            return (
              (t =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (t, e) {
                    t.__proto__ = e;
                  }) ||
                function (t, e) {
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                }),
              t(e, n)
            );
          };
          return function (e, n) {
            if ("function" != typeof n && null !== n)
              throw new TypeError(
                "Class extends value " +
                  String(n) +
                  " is not a constructor or null"
              );
            function r() {
              this.constructor = e;
            }
            t(e, n),
              (e.prototype =
                null === n
                  ? Object.create(n)
                  : ((r.prototype = n.prototype), new r()));
          };
        })(),
        Qe =
          "object" == typeof process &&
          "node" ===
            (null === (qe = process.release) || void 0 === qe
              ? void 0
              : qe.name),
        Je = (function (t) {
          function e(e) {
            void 0 === e && (e = {});
            var n =
              t.call(this, "@opentelemetry/instrumentation-fetch", We, e) ||
              this;
            return (
              (n.component = "fetch"),
              (n.version = We),
              (n.moduleName = n.component),
              (n._usedResources = new WeakSet()),
              (n._tasksCount = 0),
              n
            );
          }
          return (
            Ye(e, t),
            (e.prototype.init = function () {}),
            (e.prototype._addChildSpan = function (t, e) {
              var n = this.tracer.startSpan(
                "CORS Preflight",
                { startTime: e[Ae.FETCH_START] },
                ct.setSpan(T.active(), t)
              );
              this.getConfig().ignoreNetworkEvents || Ve(n, e),
                n.end(e[Ae.RESPONSE_END]);
            }),
            (e.prototype._addFinalSpanAttributes = function (t, e) {
              var n = $e(e.url);
              t.setAttribute(ge, e.status),
                null != e.statusText &&
                  t.setAttribute(Re.HTTP_STATUS_TEXT, e.statusText),
                t.setAttribute(_e, n.host),
                t.setAttribute(me, n.protocol.replace(":", "")),
                "undefined" != typeof navigator &&
                  t.setAttribute(ye, navigator.userAgent);
            }),
            (e.prototype._addHeaders = function (t, e) {
              if (!ze(e, this.getConfig().propagateTraceHeaderCorsUrls)) {
                var n = {};
                return (
                  j.inject(T.active(), n),
                  void (
                    Object.keys(n).length > 0 &&
                    this._diag.debug(
                      "headers inject skipped due to CORS policy"
                    )
                  )
                );
              }
              t instanceof Request ||
              t.headers instanceof Headers ||
              t.headers instanceof Map
                ? j.inject(T.active(), t.headers, {
                    set: function (t, e, n) {
                      return t.set(e, "string" == typeof n ? n : String(n));
                    },
                  })
                : ((n = {}),
                  j.inject(T.active(), n),
                  (t.headers = Object.assign({}, n, t.headers || {})));
            }),
            (e.prototype._clearResources = function () {
              0 === this._tasksCount &&
                this.getConfig().clearTimingResources &&
                (performance.clearResourceTimings(),
                (this._usedResources = new WeakSet()));
            }),
            (e.prototype._createSpan = function (t, e) {
              var n;
              if (
                (void 0 === e && (e = {}), !Oe(t, this.getConfig().ignoreUrls))
              ) {
                var r = (e.method || "GET").toUpperCase(),
                  o = "HTTP " + r;
                return this.tracer.startSpan(o, {
                  kind: be.CLIENT,
                  attributes:
                    ((n = {}),
                    (n[Re.COMPONENT] = this.moduleName),
                    (n[he] = r),
                    (n[ve] = t),
                    n),
                });
              }
              this._diag.debug("ignoring span as url matches ignored url");
            }),
            (e.prototype._findResourceAndAddNetworkEvents = function (t, e, n) {
              var r = e.entries;
              if (!r.length) {
                if (!performance.getEntriesByType) return;
                r = performance.getEntriesByType("resource");
              }
              var o = Xe(
                e.spanUrl,
                e.startTime,
                n,
                r,
                this._usedResources,
                "fetch"
              );
              if (o.mainRequest) {
                var i = o.mainRequest;
                this._markResourceAsUsed(i);
                var a = o.corsPreFlightRequest;
                a && (this._addChildSpan(t, a), this._markResourceAsUsed(a)),
                  this.getConfig().ignoreNetworkEvents || Ve(t, i);
              }
            }),
            (e.prototype._markResourceAsUsed = function (t) {
              this._usedResources.add(t);
            }),
            (e.prototype._endSpan = function (t, e, n) {
              var r = this,
                o = xe(Date.now()),
                i = De();
              this._addFinalSpanAttributes(t, n),
                setTimeout(function () {
                  var n;
                  null === (n = e.observer) || void 0 === n || n.disconnect(),
                    r._findResourceAndAddNetworkEvents(t, e, i),
                    r._tasksCount--,
                    r._clearResources(),
                    t.end(o);
                }, 300);
            }),
            (e.prototype._patchConstructor = function () {
              var t = this;
              return function (e) {
                var n = t;
                return function () {
                  for (var t = [], r = 0; r < arguments.length; r++)
                    t[r] = arguments[r];
                  var o = this,
                    i = $e(
                      t[0] instanceof Request ? t[0].url : String(t[0])
                    ).href,
                    a = t[0] instanceof Request ? t[0] : t[1] || {},
                    s = n._createSpan(i, a);
                  if (!s) return e.apply(this, t);
                  var u = n._prepareSpanData(i);
                  function c(t, e) {
                    n._applyAttributesAfterFetch(t, a, e),
                      n._endSpan(t, u, {
                        status: e.status || 0,
                        statusText: e.message,
                        url: i,
                      });
                  }
                  function l(t, e) {
                    n._applyAttributesAfterFetch(t, a, e),
                      e.status >= 200 && e.status < 400
                        ? n._endSpan(t, u, e)
                        : n._endSpan(t, u, {
                            status: e.status,
                            statusText: e.statusText,
                            url: i,
                          });
                  }
                  function p(t, e, n) {
                    try {
                      var r = n.clone(),
                        o = n.clone(),
                        i = r.body;
                      if (i) {
                        var a = i.getReader(),
                          s = function () {
                            a.read().then(
                              function (e) {
                                e.done ? l(t, o) : s();
                              },
                              function (e) {
                                c(t, e);
                              }
                            );
                          };
                        s();
                      } else l(t, n);
                    } finally {
                      e(n);
                    }
                  }
                  function f(t, e, n) {
                    try {
                      c(t, n);
                    } finally {
                      e(n);
                    }
                  }
                  return new Promise(function (t, r) {
                    return T.with(ct.setSpan(T.active(), s), function () {
                      return (
                        n._addHeaders(a, i),
                        n._tasksCount++,
                        e
                          .apply(o, a instanceof Request ? [a] : [i, a])
                          .then(p.bind(o, s, t), f.bind(o, s, r))
                      );
                    });
                  });
                };
              };
            }),
            (e.prototype._applyAttributesAfterFetch = function (t, e, n) {
              var r = this,
                o = this.getConfig().applyCustomAttributesOnSpan;
              o &&
                wt(
                  function () {
                    return o(t, e, n);
                  },
                  function (t) {
                    t && r._diag.error("applyCustomAttributesOnSpan", t);
                  },
                  !0
                );
            }),
            (e.prototype._prepareSpanData = function (t) {
              var e = De(),
                n = [];
              if ("function" != typeof PerformanceObserver)
                return { entries: n, startTime: e, spanUrl: t };
              var r = new PerformanceObserver(function (e) {
                e.getEntries().forEach(function (e) {
                  "fetch" === e.initiatorType && e.name === t && n.push(e);
                });
              });
              return (
                r.observe({ entryTypes: ["resource"] }),
                { entries: n, observer: r, startTime: e, spanUrl: t }
              );
            }),
            (e.prototype.enable = function () {
              Qe
                ? this._diag.warn(
                    "this instrumentation is intended for web usage only, it does not instrument Node.js's fetch()"
                  )
                : (St(fetch) &&
                    (this._unwrap(Ze, "fetch"),
                    this._diag.debug(
                      "removing previous patch for constructor"
                    )),
                  this._wrap(Ze, "fetch", this._patchConstructor()));
            }),
            (e.prototype.disable = function () {
              Qe ||
                (this._unwrap(Ze, "fetch"),
                (this._usedResources = new WeakSet()));
            }),
            e
          );
        })(ce),
        tn = performance,
        en = Math.pow(10, 6),
        nn = Math.pow(10, 9);
      function rn(t) {
        var e = t / 1e3;
        return [Math.trunc(e), Math.round((t % 1e3) * en)];
      }
      function on(t) {
        return (
          (e = rn(
            (function () {
              var t = tn.timeOrigin;
              if ("number" != typeof t) {
                var e = tn;
                t = e.timing && e.timing.fetchStart;
              }
              return t;
            })()
          )),
          (n = rn("number" == typeof t ? t : tn.now())),
          (r = [e[0] + n[0], e[1] + n[1]])[1] >= nn &&
            ((r[1] -= nn), (r[0] += 1)),
          r
        );
        var e, n, r;
      }
      function an(t, e) {
        if (t.nodeType === Node.DOCUMENT_NODE) return "/";
        var n = (function (t, e) {
          var n = t.nodeType,
            r = (function (t) {
              if (!t.parentNode) return 0;
              var e = [t.nodeType];
              t.nodeType === Node.CDATA_SECTION_NODE && e.push(Node.TEXT_NODE);
              var n = Array.from(t.parentNode.childNodes);
              return (n = n.filter(function (n) {
                var r = n.localName;
                return e.indexOf(n.nodeType) >= 0 && r === t.localName;
              })).length >= 1
                ? n.indexOf(t) + 1
                : 0;
            })(t),
            o = "";
          if (n === Node.ELEMENT_NODE) {
            var i = t.getAttribute("id");
            if (e && i) return '//*[@id="' + i + '"]';
            o = t.localName;
          } else if (n === Node.TEXT_NODE || n === Node.CDATA_SECTION_NODE)
            o = "text()";
          else {
            if (n !== Node.COMMENT_NODE) return "";
            o = "comment()";
          }
          return o && r > 1 ? "/" + o + "[" + r + "]" : "/" + o;
        })(t, e);
        if (e && n.indexOf("@id") > 0) return n;
        var r = "";
        return t.parentNode && (r += an(t.parentNode, !1)), r + n;
      }
      !(function (t) {
        (t.EVENT_TYPE = "event_type"),
          (t.TARGET_ELEMENT = "target_element"),
          (t.TARGET_XPATH = "target_xpath"),
          (t.HTTP_URL = "http.url");
      })(Ke || (Ke = {}));
      var sn = "0.41.0",
        un = (function () {
          var t = function (e, n) {
            return (
              (t =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (t, e) {
                    t.__proto__ = e;
                  }) ||
                function (t, e) {
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                }),
              t(e, n)
            );
          };
          return function (e, n) {
            if ("function" != typeof n && null !== n)
              throw new TypeError(
                "Class extends value " +
                  String(n) +
                  " is not a constructor or null"
              );
            function r() {
              this.constructor = e;
            }
            t(e, n),
              (e.prototype =
                null === n
                  ? Object.create(n)
                  : ((r.prototype = n.prototype), new r()));
          };
        })(),
        cn = ["click"];
      function ln() {
        return !1;
      }
      var pn,
        fn = (function (t) {
          function e(e) {
            var n;
            void 0 === e && (e = {});
            var r =
              t.call(
                this,
                "@opentelemetry/instrumentation-user-interaction",
                sn,
                e
              ) || this;
            return (
              (r.version = sn),
              (r.moduleName = "user-interaction"),
              (r._spansData = new WeakMap()),
              (r._wrappedListeners = new WeakMap()),
              (r._eventsSpanMap = new WeakMap()),
              (r._eventNames = new Set(
                null !== (n = null == e ? void 0 : e.eventNames) && void 0 !== n
                  ? n
                  : cn
              )),
              (r._shouldPreventSpanCreation =
                "function" ==
                typeof (null == e ? void 0 : e.shouldPreventSpanCreation)
                  ? e.shouldPreventSpanCreation
                  : ln),
              r
            );
          }
          return (
            un(e, t),
            (e.prototype.init = function () {}),
            (e.prototype._checkForTimeout = function (t, e) {
              var n = this._spansData.get(e);
              n &&
                ("setTimeout" === t.source
                  ? (n.hrTimeLastTimeout = on())
                  : "Promise.then" !== t.source &&
                    "setTimeout" !== t.source &&
                    (n.hrTimeLastTimeout = void 0));
            }),
            (e.prototype._allowEventName = function (t) {
              return this._eventNames.has(t);
            }),
            (e.prototype._createSpan = function (t, e, n) {
              var r;
              if (
                t instanceof HTMLElement &&
                t.getAttribute &&
                !t.hasAttribute("disabled") &&
                this._allowEventName(e)
              ) {
                var o = an(t, !0);
                try {
                  var i = this.tracer.startSpan(
                    e,
                    {
                      attributes:
                        ((r = {}),
                        (r[Ke.EVENT_TYPE] = e),
                        (r[Ke.TARGET_ELEMENT] = t.tagName),
                        (r[Ke.TARGET_XPATH] = o),
                        (r[Ke.HTTP_URL] = window.location.href),
                        r),
                    },
                    n ? ct.setSpan(T.active(), n) : void 0
                  );
                  if (!0 === this._shouldPreventSpanCreation(e, t, i)) return;
                  return this._spansData.set(i, { taskCount: 0 }), i;
                } catch (t) {
                  this._diag.error(
                    "failed to start create new user interaction span",
                    t
                  );
                }
              }
            }),
            (e.prototype._decrementTask = function (t) {
              var e = this._spansData.get(t);
              e &&
                (e.taskCount--,
                0 === e.taskCount &&
                  this._tryToEndSpan(t, e.hrTimeLastTimeout));
            }),
            (e.prototype._getCurrentSpan = function (t) {
              var e = t.get("OT_ZONE_CONTEXT");
              return e ? ct.getSpan(e) : e;
            }),
            (e.prototype._incrementTask = function (t) {
              var e = this._spansData.get(t);
              e && e.taskCount++;
            }),
            (e.prototype.addPatchedListener = function (t, e, n, r) {
              var o = this._wrappedListeners.get(n);
              o || ((o = new Map()), this._wrappedListeners.set(n, o));
              var i = o.get(e);
              return (
                i || ((i = new Map()), o.set(e, i)),
                !i.has(t) && (i.set(t, r), !0)
              );
            }),
            (e.prototype.removePatchedListener = function (t, e, n) {
              var r = this._wrappedListeners.get(n);
              if (r) {
                var o = r.get(e);
                if (o) {
                  var i = o.get(t);
                  return (
                    i &&
                      (o.delete(t),
                      0 === o.size &&
                        (r.delete(e),
                        0 === r.size && this._wrappedListeners.delete(n))),
                    i
                  );
                }
              }
            }),
            (e.prototype._invokeListener = function (t, e, n) {
              return "function" == typeof t
                ? t.apply(e, n)
                : t.handleEvent(n[0]);
            }),
            (e.prototype._patchAddEventListener = function () {
              var t = this;
              return function (e) {
                return function (n, r, o) {
                  if (!r) return e.call(this, n, r, o);
                  var i = o && "object" == typeof o && o.once,
                    a = function () {
                      for (
                        var e, o = this, a = [], s = 0;
                        s < arguments.length;
                        s++
                      )
                        a[s] = arguments[s];
                      var u = a[0],
                        c = null == u ? void 0 : u.target;
                      u && (e = t._eventsSpanMap.get(u)),
                        i && t.removePatchedListener(this, n, r);
                      var l = t._createSpan(c, n, e);
                      return l
                        ? (u && t._eventsSpanMap.set(u, l),
                          T.with(ct.setSpan(T.active(), l), function () {
                            var e = t._invokeListener(r, o, a);
                            return l.end(), e;
                          }))
                        : t._invokeListener(r, this, a);
                    };
                  return t.addPatchedListener(this, n, r, a)
                    ? e.call(this, n, a, o)
                    : void 0;
                };
              };
            }),
            (e.prototype._patchRemoveEventListener = function () {
              var t = this;
              return function (e) {
                return function (n, r, o) {
                  var i = t.removePatchedListener(this, n, r);
                  return i ? e.call(this, n, i, o) : e.call(this, n, r, o);
                };
              };
            }),
            (e.prototype._getPatchableEventTargets = function () {
              return window.EventTarget
                ? [EventTarget.prototype]
                : [Node.prototype, Window.prototype];
            }),
            (e.prototype._patchHistoryApi = function () {
              this._unpatchHistoryApi(),
                this._wrap(history, "replaceState", this._patchHistoryMethod()),
                this._wrap(history, "pushState", this._patchHistoryMethod()),
                this._wrap(history, "back", this._patchHistoryMethod()),
                this._wrap(history, "forward", this._patchHistoryMethod()),
                this._wrap(history, "go", this._patchHistoryMethod());
            }),
            (e.prototype._patchHistoryMethod = function () {
              var t = this;
              return function (e) {
                return function () {
                  for (var n = [], r = 0; r < arguments.length; r++)
                    n[r] = arguments[r];
                  var o =
                      "" + location.pathname + location.hash + location.search,
                    i = e.apply(this, n),
                    a =
                      "" + location.pathname + location.hash + location.search;
                  return o !== a && t._updateInteractionName(a), i;
                };
              };
            }),
            (e.prototype._unpatchHistoryApi = function () {
              St(history.replaceState) && this._unwrap(history, "replaceState"),
                St(history.pushState) && this._unwrap(history, "pushState"),
                St(history.back) && this._unwrap(history, "back"),
                St(history.forward) && this._unwrap(history, "forward"),
                St(history.go) && this._unwrap(history, "go");
            }),
            (e.prototype._updateInteractionName = function (t) {
              var e = ct.getSpan(T.active());
              e &&
                "function" == typeof e.updateName &&
                e.updateName("Navigation: " + t);
            }),
            (e.prototype._patchZoneCancelTask = function () {
              var t = this;
              return function (e) {
                return function (n) {
                  var r = Zone.current,
                    o = t._getCurrentSpan(r);
                  return (
                    o && t._shouldCountTask(n, r) && t._decrementTask(o),
                    e.call(this, n)
                  );
                };
              };
            }),
            (e.prototype._patchZoneScheduleTask = function () {
              var t = this;
              return function (e) {
                return function (n) {
                  var r = Zone.current,
                    o = t._getCurrentSpan(r);
                  return (
                    o &&
                      t._shouldCountTask(n, r) &&
                      (t._incrementTask(o), t._checkForTimeout(n, o)),
                    e.call(this, n)
                  );
                };
              };
            }),
            (e.prototype._patchZoneRunTask = function () {
              var t = this;
              return function (e) {
                return function (n, r, o) {
                  var i,
                    a =
                      Array.isArray(o) && o[0] instanceof Event ? o[0] : void 0,
                    s = null == a ? void 0 : a.target,
                    u = this;
                  if (s) {
                    if ((i = t._createSpan(s, n.eventName)))
                      return (
                        t._incrementTask(i),
                        u.run(function () {
                          try {
                            return T.with(
                              ct.setSpan(T.active(), i),
                              function () {
                                var t = Zone.current;
                                return (n._zone = t), e.call(t, n, r, o);
                              }
                            );
                          } finally {
                            t._decrementTask(i);
                          }
                        })
                      );
                  } else i = t._getCurrentSpan(u);
                  try {
                    return e.call(u, n, r, o);
                  } finally {
                    i && t._shouldCountTask(n, u) && t._decrementTask(i);
                  }
                };
              };
            }),
            (e.prototype._shouldCountTask = function (t, e) {
              if (
                (t._zone && (e = t._zone), !e || !t.data || t.data.isPeriodic)
              )
                return !1;
              var n = this._getCurrentSpan(e);
              return !(
                !n ||
                !this._spansData.get(n) ||
                ("macroTask" !== t.type && "microTask" !== t.type)
              );
            }),
            (e.prototype._tryToEndSpan = function (t, e) {
              t &&
                this._spansData.get(t) &&
                (t.end(e), this._spansData.delete(t));
            }),
            (e.prototype.enable = function () {
              var t = this,
                e = this.getZoneWithPrototype();
              this._diag.debug(
                "applying patch to",
                this.moduleName,
                this.version,
                "zone:",
                !!e
              ),
                e
                  ? (St(e.prototype.runTask) &&
                      (this._unwrap(e.prototype, "runTask"),
                      this._diag.debug(
                        "removing previous patch from method runTask"
                      )),
                    St(e.prototype.scheduleTask) &&
                      (this._unwrap(e.prototype, "scheduleTask"),
                      this._diag.debug(
                        "removing previous patch from method scheduleTask"
                      )),
                    St(e.prototype.cancelTask) &&
                      (this._unwrap(e.prototype, "cancelTask"),
                      this._diag.debug(
                        "removing previous patch from method cancelTask"
                      )),
                    (this._zonePatched = !0),
                    this._wrap(
                      e.prototype,
                      "runTask",
                      this._patchZoneRunTask()
                    ),
                    this._wrap(
                      e.prototype,
                      "scheduleTask",
                      this._patchZoneScheduleTask()
                    ),
                    this._wrap(
                      e.prototype,
                      "cancelTask",
                      this._patchZoneCancelTask()
                    ))
                  : ((this._zonePatched = !1),
                    this._getPatchableEventTargets().forEach(function (e) {
                      St(e.addEventListener) &&
                        (t._unwrap(e, "addEventListener"),
                        t._diag.debug(
                          "removing previous patch from method addEventListener"
                        )),
                        St(e.removeEventListener) &&
                          (t._unwrap(e, "removeEventListener"),
                          t._diag.debug(
                            "removing previous patch from method removeEventListener"
                          )),
                        t._wrap(
                          e,
                          "addEventListener",
                          t._patchAddEventListener()
                        ),
                        t._wrap(
                          e,
                          "removeEventListener",
                          t._patchRemoveEventListener()
                        );
                    })),
                this._patchHistoryApi();
            }),
            (e.prototype.disable = function () {
              var t = this,
                e = this.getZoneWithPrototype();
              this._diag.debug(
                "removing patch from",
                this.moduleName,
                this.version,
                "zone:",
                !!e
              ),
                e && this._zonePatched
                  ? (St(e.prototype.runTask) &&
                      this._unwrap(e.prototype, "runTask"),
                    St(e.prototype.scheduleTask) &&
                      this._unwrap(e.prototype, "scheduleTask"),
                    St(e.prototype.cancelTask) &&
                      this._unwrap(e.prototype, "cancelTask"))
                  : this._getPatchableEventTargets().forEach(function (e) {
                      St(e.addEventListener) &&
                        t._unwrap(e, "addEventListener"),
                        St(e.removeEventListener) &&
                          t._unwrap(e, "removeEventListener");
                    }),
                this._unpatchHistoryApi();
            }),
            (e.prototype.getZoneWithPrototype = function () {
              return window.Zone;
            }),
            e
          );
        })(ce);
      !(function (t) {
        (t.METHOD_OPEN = "open"),
          (t.METHOD_SEND = "send"),
          (t.EVENT_ABORT = "abort"),
          (t.EVENT_ERROR = "error"),
          (t.EVENT_LOAD = "loaded"),
          (t.EVENT_TIMEOUT = "timeout");
      })(pn || (pn = {}));
      var dn,
        hn = "0.54.2";
      !(function (t) {
        t.HTTP_STATUS_TEXT = "http.status_text";
      })(dn || (dn = {}));
      var vn,
        _n,
        mn = (function () {
          var t = function (e, n) {
            return (
              (t =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (t, e) {
                    t.__proto__ = e;
                  }) ||
                function (t, e) {
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                }),
              t(e, n)
            );
          };
          return function (e, n) {
            if ("function" != typeof n && null !== n)
              throw new TypeError(
                "Class extends value " +
                  String(n) +
                  " is not a constructor or null"
              );
            function r() {
              this.constructor = e;
            }
            t(e, n),
              (e.prototype =
                null === n
                  ? Object.create(n)
                  : ((r.prototype = n.prototype), new r()));
          };
        })(),
        gn = (function (t) {
          function e(e) {
            void 0 === e && (e = {});
            var n =
              t.call(
                this,
                "@opentelemetry/instrumentation-xml-http-request",
                hn,
                e
              ) || this;
            return (
              (n.component = "xml-http-request"),
              (n.version = hn),
              (n.moduleName = n.component),
              (n._tasksCount = 0),
              (n._xhrMem = new WeakMap()),
              (n._usedResources = new WeakSet()),
              n
            );
          }
          return (
            mn(e, t),
            (e.prototype.init = function () {}),
            (e.prototype._addHeaders = function (t, e) {
              if (
                !ze($e(e).href, this.getConfig().propagateTraceHeaderCorsUrls)
              ) {
                var n = {};
                return (
                  j.inject(T.active(), n),
                  void (
                    Object.keys(n).length > 0 &&
                    this._diag.debug(
                      "headers inject skipped due to CORS policy"
                    )
                  )
                );
              }
              var r = {};
              j.inject(T.active(), r),
                Object.keys(r).forEach(function (e) {
                  t.setRequestHeader(e, String(r[e]));
                });
            }),
            (e.prototype._addChildSpan = function (t, e) {
              var n = this;
              T.with(ct.setSpan(T.active(), t), function () {
                var t = n.tracer.startSpan("CORS Preflight", {
                  startTime: e[Ae.FETCH_START],
                });
                n.getConfig().ignoreNetworkEvents || Ve(t, e),
                  t.end(e[Ae.RESPONSE_END]);
              });
            }),
            (e.prototype._addFinalSpanAttributes = function (t, e, n) {
              if ("string" == typeof n) {
                var r = $e(n);
                void 0 !== e.status && t.setAttribute(ge, e.status),
                  void 0 !== e.statusText &&
                    t.setAttribute(dn.HTTP_STATUS_TEXT, e.statusText),
                  t.setAttribute(_e, r.host),
                  t.setAttribute(me, r.protocol.replace(":", "")),
                  t.setAttribute(ye, navigator.userAgent);
              }
            }),
            (e.prototype._applyAttributesAfterXHR = function (t, e) {
              var n = this,
                r = this.getConfig().applyCustomAttributesOnSpan;
              "function" == typeof r &&
                wt(
                  function () {
                    return r(t, e);
                  },
                  function (t) {
                    t && n._diag.error("applyCustomAttributesOnSpan", t);
                  },
                  !0
                );
            }),
            (e.prototype._addResourceObserver = function (t, e) {
              var n = this._xhrMem.get(t);
              n &&
                "function" == typeof PerformanceObserver &&
                "function" == typeof PerformanceResourceTiming &&
                ((n.createdResources = {
                  observer: new PerformanceObserver(function (t) {
                    var r = t.getEntries(),
                      o = $e(e);
                    r.forEach(function (t) {
                      "xmlhttprequest" === t.initiatorType &&
                        t.name === o.href &&
                        n.createdResources &&
                        n.createdResources.entries.push(t);
                    });
                  }),
                  entries: [],
                }),
                n.createdResources.observer.observe({
                  entryTypes: ["resource"],
                }));
            }),
            (e.prototype._clearResources = function () {
              0 === this._tasksCount &&
                this.getConfig().clearTimingResources &&
                (Pe.clearResourceTimings(),
                (this._xhrMem = new WeakMap()),
                (this._usedResources = new WeakSet()));
            }),
            (e.prototype._findResourceAndAddNetworkEvents = function (
              t,
              e,
              n,
              r,
              o
            ) {
              if (n && r && o && t.createdResources) {
                var i = t.createdResources.entries;
                (i && i.length) || (i = Pe.getEntriesByType("resource"));
                var a = Xe($e(n).href, r, o, i, this._usedResources);
                if (a.mainRequest) {
                  var s = a.mainRequest;
                  this._markResourceAsUsed(s);
                  var u = a.corsPreFlightRequest;
                  u && (this._addChildSpan(e, u), this._markResourceAsUsed(u)),
                    this.getConfig().ignoreNetworkEvents || Ve(e, s);
                }
              }
            }),
            (e.prototype._cleanPreviousSpanInformation = function (t) {
              var e = this._xhrMem.get(t);
              if (e) {
                var n = e.callbackToRemoveEvents;
                n && n(), this._xhrMem.delete(t);
              }
            }),
            (e.prototype._createSpan = function (t, e, n) {
              var r;
              if (!Oe(e, this.getConfig().ignoreUrls)) {
                var o = n.toUpperCase(),
                  i = this.tracer.startSpan(o, {
                    kind: be.CLIENT,
                    attributes:
                      ((r = {}), (r[he] = n), (r[ve] = $e(e).toString()), r),
                  });
                return (
                  i.addEvent(pn.METHOD_OPEN),
                  this._cleanPreviousSpanInformation(t),
                  this._xhrMem.set(t, { span: i, spanUrl: e }),
                  i
                );
              }
              this._diag.debug("ignoring span as url matches ignored url");
            }),
            (e.prototype._markResourceAsUsed = function (t) {
              this._usedResources.add(t);
            }),
            (e.prototype._patchOpen = function () {
              var t = this;
              return function (e) {
                var n = t;
                return function () {
                  for (var t = [], r = 0; r < arguments.length; r++)
                    t[r] = arguments[r];
                  var o = t[0],
                    i = t[1];
                  return n._createSpan(this, i, o), e.apply(this, t);
                };
              };
            }),
            (e.prototype._patchSend = function () {
              var t = this;
              function e(e, n) {
                var r = t._xhrMem.get(n);
                if (r) {
                  (r.status = n.status),
                    (r.statusText = n.statusText),
                    t._xhrMem.delete(n),
                    r.span && t._applyAttributesAfterXHR(r.span, n);
                  var o = De(),
                    i = Date.now();
                  setTimeout(function () {
                    !(function (e, n, r, o) {
                      var i = n.callbackToRemoveEvents;
                      "function" == typeof i && i();
                      var a = n.span,
                        s = n.spanUrl,
                        u = n.sendStartTime;
                      a &&
                        (t._findResourceAndAddNetworkEvents(n, a, s, u, r),
                        a.addEvent(e, o),
                        t._addFinalSpanAttributes(a, n, s),
                        a.end(o),
                        t._tasksCount--),
                        t._clearResources();
                    })(e, r, o, i);
                  }, 300);
                }
              }
              function n() {
                e(pn.EVENT_ERROR, this);
              }
              function r() {
                e(pn.EVENT_ABORT, this);
              }
              function o() {
                e(pn.EVENT_TIMEOUT, this);
              }
              function i() {
                this.status < 299
                  ? e(pn.EVENT_LOAD, this)
                  : e(pn.EVENT_ERROR, this);
              }
              return function (e) {
                return function () {
                  for (var a = this, s = [], u = 0; u < arguments.length; u++)
                    s[u] = arguments[u];
                  var c = t._xhrMem.get(this);
                  if (!c) return e.apply(this, s);
                  var l = c.span,
                    p = c.spanUrl;
                  return (
                    l &&
                      p &&
                      T.with(ct.setSpan(T.active(), l), function () {
                        t._tasksCount++,
                          (c.sendStartTime = De()),
                          l.addEvent(pn.METHOD_SEND),
                          a.addEventListener("abort", r),
                          a.addEventListener("error", n),
                          a.addEventListener("load", i),
                          a.addEventListener("timeout", o),
                          (c.callbackToRemoveEvents = function () {
                            !(function (e) {
                              e.removeEventListener("abort", r),
                                e.removeEventListener("error", n),
                                e.removeEventListener("load", i),
                                e.removeEventListener("timeout", o);
                              var a = t._xhrMem.get(e);
                              a && (a.callbackToRemoveEvents = void 0);
                            })(a),
                              c.createdResources &&
                                c.createdResources.observer.disconnect();
                          }),
                          t._addHeaders(a, p),
                          t._addResourceObserver(a, p);
                      }),
                    e.apply(this, s)
                  );
                };
              };
            }),
            (e.prototype.enable = function () {
              this._diag.debug(
                "applying patch to",
                this.moduleName,
                this.version
              ),
                St(XMLHttpRequest.prototype.open) &&
                  (this._unwrap(XMLHttpRequest.prototype, "open"),
                  this._diag.debug("removing previous patch from method open")),
                St(XMLHttpRequest.prototype.send) &&
                  (this._unwrap(XMLHttpRequest.prototype, "send"),
                  this._diag.debug("removing previous patch from method send")),
                this._wrap(XMLHttpRequest.prototype, "open", this._patchOpen()),
                this._wrap(XMLHttpRequest.prototype, "send", this._patchSend());
            }),
            (e.prototype.disable = function () {
              this._diag.debug(
                "removing patch from",
                this.moduleName,
                this.version
              ),
                this._unwrap(XMLHttpRequest.prototype, "open"),
                this._unwrap(XMLHttpRequest.prototype, "send"),
                (this._tasksCount = 0),
                (this._xhrMem = new WeakMap()),
                (this._usedResources = new WeakSet());
            }),
            e
          );
        })(ce),
        yn = {
          "@opentelemetry/instrumentation-document-load": we,
          "@opentelemetry/instrumentation-fetch": Je,
          "@opentelemetry/instrumentation-user-interaction": fn,
          "@opentelemetry/instrumentation-xml-http-request": gn,
        },
        bn = "service.name",
        En = "telemetry.sdk.name",
        Tn = "telemetry.sdk.language",
        wn = "telemetry.sdk.version",
        Sn =
          (((vn = {})[En] = "opentelemetry"),
          (vn["process.runtime.name"] = "browser"),
          (vn[Tn] = "webjs"),
          (vn[wn] = "1.27.0"),
          vn),
        On = function () {
          return (
            (On =
              Object.assign ||
              function (t) {
                for (var e, n = 1, r = arguments.length; n < r; n++)
                  for (var o in (e = arguments[n]))
                    Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
                return t;
              }),
            On.apply(this, arguments)
          );
        },
        An = (function () {
          function t(t, e) {
            var n,
              r = this;
            (this._attributes = t),
              (this.asyncAttributesPending = null != e),
              (this._syncAttributes =
                null !== (n = this._attributes) && void 0 !== n ? n : {}),
              (this._asyncAttributesPromise =
                null == e
                  ? void 0
                  : e.then(
                      function (t) {
                        return (
                          (r._attributes = Object.assign({}, r._attributes, t)),
                          (r.asyncAttributesPending = !1),
                          t
                        );
                      },
                      function (t) {
                        return (
                          v.debug(
                            "a resource's async attributes promise rejected: %s",
                            t
                          ),
                          (r.asyncAttributesPending = !1),
                          {}
                        );
                      }
                    ));
          }
          return (
            (t.empty = function () {
              return t.EMPTY;
            }),
            (t.default = function () {
              var e;
              return new t(
                (((e = {})[bn] = "unknown_service"),
                (e[Tn] = Sn[Tn]),
                (e[En] = Sn[En]),
                (e[wn] = Sn[wn]),
                e)
              );
            }),
            Object.defineProperty(t.prototype, "attributes", {
              get: function () {
                var t;
                return (
                  this.asyncAttributesPending &&
                    v.error(
                      "Accessing resource attributes before async attributes settled"
                    ),
                  null !== (t = this._attributes) && void 0 !== t ? t : {}
                );
              },
              enumerable: !1,
              configurable: !0,
            }),
            (t.prototype.waitForAsyncAttributes = function () {
              return (function (t, e, n, r) {
                return new (n || (n = Promise))(function (o, i) {
                  function a(t) {
                    try {
                      u(r.next(t));
                    } catch (t) {
                      i(t);
                    }
                  }
                  function s(t) {
                    try {
                      u(r.throw(t));
                    } catch (t) {
                      i(t);
                    }
                  }
                  function u(t) {
                    var e;
                    t.done
                      ? o(t.value)
                      : ((e = t.value),
                        e instanceof n
                          ? e
                          : new n(function (t) {
                              t(e);
                            })).then(a, s);
                  }
                  u((r = r.apply(t, e || [])).next());
                });
              })(this, void 0, void 0, function () {
                return (function (t, e) {
                  var n,
                    r,
                    o,
                    i,
                    a = {
                      label: 0,
                      sent: function () {
                        if (1 & o[0]) throw o[1];
                        return o[1];
                      },
                      trys: [],
                      ops: [],
                    };
                  return (
                    (i = { next: s(0), throw: s(1), return: s(2) }),
                    "function" == typeof Symbol &&
                      (i[Symbol.iterator] = function () {
                        return this;
                      }),
                    i
                  );
                  function s(i) {
                    return function (s) {
                      return (function (i) {
                        if (n)
                          throw new TypeError(
                            "Generator is already executing."
                          );
                        for (; a; )
                          try {
                            if (
                              ((n = 1),
                              r &&
                                (o =
                                  2 & i[0]
                                    ? r.return
                                    : i[0]
                                    ? r.throw ||
                                      ((o = r.return) && o.call(r), 0)
                                    : r.next) &&
                                !(o = o.call(r, i[1])).done)
                            )
                              return o;
                            switch (
                              ((r = 0), o && (i = [2 & i[0], o.value]), i[0])
                            ) {
                              case 0:
                              case 1:
                                o = i;
                                break;
                              case 4:
                                return a.label++, { value: i[1], done: !1 };
                              case 5:
                                a.label++, (r = i[1]), (i = [0]);
                                continue;
                              case 7:
                                (i = a.ops.pop()), a.trys.pop();
                                continue;
                              default:
                                if (
                                  !(
                                    (o =
                                      (o = a.trys).length > 0 &&
                                      o[o.length - 1]) ||
                                    (6 !== i[0] && 2 !== i[0])
                                  )
                                ) {
                                  a = 0;
                                  continue;
                                }
                                if (
                                  3 === i[0] &&
                                  (!o || (i[1] > o[0] && i[1] < o[3]))
                                ) {
                                  a.label = i[1];
                                  break;
                                }
                                if (6 === i[0] && a.label < o[1]) {
                                  (a.label = o[1]), (o = i);
                                  break;
                                }
                                if (o && a.label < o[2]) {
                                  (a.label = o[2]), a.ops.push(i);
                                  break;
                                }
                                o[2] && a.ops.pop(), a.trys.pop();
                                continue;
                            }
                            i = e.call(t, a);
                          } catch (t) {
                            (i = [6, t]), (r = 0);
                          } finally {
                            n = o = 0;
                          }
                        if (5 & i[0]) throw i[1];
                        return { value: i[0] ? i[1] : void 0, done: !0 };
                      })([i, s]);
                    };
                  }
                })(this, function (t) {
                  switch (t.label) {
                    case 0:
                      return this.asyncAttributesPending
                        ? [4, this._asyncAttributesPromise]
                        : [3, 2];
                    case 1:
                      t.sent(), (t.label = 2);
                    case 2:
                      return [2];
                  }
                });
              });
            }),
            (t.prototype.merge = function (e) {
              var n,
                r = this;
              if (!e) return this;
              var o = On(
                On({}, this._syncAttributes),
                null !== (n = e._syncAttributes) && void 0 !== n
                  ? n
                  : e.attributes
              );
              if (!this._asyncAttributesPromise && !e._asyncAttributesPromise)
                return new t(o);
              var i = Promise.all([
                this._asyncAttributesPromise,
                e._asyncAttributesPromise,
              ]).then(function (t) {
                var n,
                  o = (function (t, e) {
                    var n = "function" == typeof Symbol && t[Symbol.iterator];
                    if (!n) return t;
                    var r,
                      o,
                      i = n.call(t),
                      a = [];
                    try {
                      for (
                        ;
                        (void 0 === e || e-- > 0) && !(r = i.next()).done;

                      )
                        a.push(r.value);
                    } catch (t) {
                      o = { error: t };
                    } finally {
                      try {
                        r && !r.done && (n = i.return) && n.call(i);
                      } finally {
                        if (o) throw o.error;
                      }
                    }
                    return a;
                  })(t, 2),
                  i = o[0],
                  a = o[1];
                return On(
                  On(
                    On(On({}, r._syncAttributes), i),
                    null !== (n = e._syncAttributes) && void 0 !== n
                      ? n
                      : e.attributes
                  ),
                  a
                );
              });
              return new t(o, i);
            }),
            (t.EMPTY = new t({})),
            t
          );
        })();
      !(function (t) {
        (t.AlwaysOff = "always_off"),
          (t.AlwaysOn = "always_on"),
          (t.ParentBasedAlwaysOff = "parentbased_always_off"),
          (t.ParentBasedAlwaysOn = "parentbased_always_on"),
          (t.ParentBasedTraceIdRatio = "parentbased_traceidratio"),
          (t.TraceIdRatio = "traceidratio");
      })(_n || (_n = {}));
      var Ln = ",",
        Rn = ["OTEL_SDK_DISABLED"];
      function Pn(t) {
        return Rn.indexOf(t) > -1;
      }
      var Cn = [
        "OTEL_BSP_EXPORT_TIMEOUT",
        "OTEL_BSP_MAX_EXPORT_BATCH_SIZE",
        "OTEL_BSP_MAX_QUEUE_SIZE",
        "OTEL_BSP_SCHEDULE_DELAY",
        "OTEL_BLRP_EXPORT_TIMEOUT",
        "OTEL_BLRP_MAX_EXPORT_BATCH_SIZE",
        "OTEL_BLRP_MAX_QUEUE_SIZE",
        "OTEL_BLRP_SCHEDULE_DELAY",
        "OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT",
        "OTEL_ATTRIBUTE_COUNT_LIMIT",
        "OTEL_SPAN_ATTRIBUTE_VALUE_LENGTH_LIMIT",
        "OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT",
        "OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT",
        "OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT",
        "OTEL_SPAN_EVENT_COUNT_LIMIT",
        "OTEL_SPAN_LINK_COUNT_LIMIT",
        "OTEL_SPAN_ATTRIBUTE_PER_EVENT_COUNT_LIMIT",
        "OTEL_SPAN_ATTRIBUTE_PER_LINK_COUNT_LIMIT",
        "OTEL_EXPORTER_OTLP_TIMEOUT",
        "OTEL_EXPORTER_OTLP_TRACES_TIMEOUT",
        "OTEL_EXPORTER_OTLP_METRICS_TIMEOUT",
        "OTEL_EXPORTER_OTLP_LOGS_TIMEOUT",
        "OTEL_EXPORTER_JAEGER_AGENT_PORT",
      ];
      function Nn(t) {
        return Cn.indexOf(t) > -1;
      }
      var xn = [
        "OTEL_NO_PATCH_MODULES",
        "OTEL_PROPAGATORS",
        "OTEL_SEMCONV_STABILITY_OPT_IN",
      ];
      function In(t) {
        return xn.indexOf(t) > -1;
      }
      var Dn = 1 / 0,
        Mn = 128,
        kn = {
          OTEL_SDK_DISABLED: !1,
          CONTAINER_NAME: "",
          ECS_CONTAINER_METADATA_URI_V4: "",
          ECS_CONTAINER_METADATA_URI: "",
          HOSTNAME: "",
          KUBERNETES_SERVICE_HOST: "",
          NAMESPACE: "",
          OTEL_BSP_EXPORT_TIMEOUT: 3e4,
          OTEL_BSP_MAX_EXPORT_BATCH_SIZE: 512,
          OTEL_BSP_MAX_QUEUE_SIZE: 2048,
          OTEL_BSP_SCHEDULE_DELAY: 5e3,
          OTEL_BLRP_EXPORT_TIMEOUT: 3e4,
          OTEL_BLRP_MAX_EXPORT_BATCH_SIZE: 512,
          OTEL_BLRP_MAX_QUEUE_SIZE: 2048,
          OTEL_BLRP_SCHEDULE_DELAY: 5e3,
          OTEL_EXPORTER_JAEGER_AGENT_HOST: "",
          OTEL_EXPORTER_JAEGER_AGENT_PORT: 6832,
          OTEL_EXPORTER_JAEGER_ENDPOINT: "",
          OTEL_EXPORTER_JAEGER_PASSWORD: "",
          OTEL_EXPORTER_JAEGER_USER: "",
          OTEL_EXPORTER_OTLP_ENDPOINT: "",
          OTEL_EXPORTER_OTLP_TRACES_ENDPOINT: "",
          OTEL_EXPORTER_OTLP_METRICS_ENDPOINT: "",
          OTEL_EXPORTER_OTLP_LOGS_ENDPOINT: "",
          OTEL_EXPORTER_OTLP_HEADERS: "",
          OTEL_EXPORTER_OTLP_TRACES_HEADERS: "",
          OTEL_EXPORTER_OTLP_METRICS_HEADERS: "",
          OTEL_EXPORTER_OTLP_LOGS_HEADERS: "",
          OTEL_EXPORTER_OTLP_TIMEOUT: 1e4,
          OTEL_EXPORTER_OTLP_TRACES_TIMEOUT: 1e4,
          OTEL_EXPORTER_OTLP_METRICS_TIMEOUT: 1e4,
          OTEL_EXPORTER_OTLP_LOGS_TIMEOUT: 1e4,
          OTEL_EXPORTER_ZIPKIN_ENDPOINT: "http://localhost:9411/api/v2/spans",
          OTEL_LOG_LEVEL: p.INFO,
          OTEL_NO_PATCH_MODULES: [],
          OTEL_PROPAGATORS: ["tracecontext", "baggage"],
          OTEL_RESOURCE_ATTRIBUTES: "",
          OTEL_SERVICE_NAME: "",
          OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT: Dn,
          OTEL_ATTRIBUTE_COUNT_LIMIT: Mn,
          OTEL_SPAN_ATTRIBUTE_VALUE_LENGTH_LIMIT: Dn,
          OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT: Mn,
          OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT: Dn,
          OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT: Mn,
          OTEL_SPAN_EVENT_COUNT_LIMIT: 128,
          OTEL_SPAN_LINK_COUNT_LIMIT: 128,
          OTEL_SPAN_ATTRIBUTE_PER_EVENT_COUNT_LIMIT: 128,
          OTEL_SPAN_ATTRIBUTE_PER_LINK_COUNT_LIMIT: 128,
          OTEL_TRACES_EXPORTER: "",
          OTEL_TRACES_SAMPLER: _n.ParentBasedAlwaysOn,
          OTEL_TRACES_SAMPLER_ARG: "",
          OTEL_LOGS_EXPORTER: "",
          OTEL_EXPORTER_OTLP_INSECURE: "",
          OTEL_EXPORTER_OTLP_TRACES_INSECURE: "",
          OTEL_EXPORTER_OTLP_METRICS_INSECURE: "",
          OTEL_EXPORTER_OTLP_LOGS_INSECURE: "",
          OTEL_EXPORTER_OTLP_CERTIFICATE: "",
          OTEL_EXPORTER_OTLP_TRACES_CERTIFICATE: "",
          OTEL_EXPORTER_OTLP_METRICS_CERTIFICATE: "",
          OTEL_EXPORTER_OTLP_LOGS_CERTIFICATE: "",
          OTEL_EXPORTER_OTLP_COMPRESSION: "",
          OTEL_EXPORTER_OTLP_TRACES_COMPRESSION: "",
          OTEL_EXPORTER_OTLP_METRICS_COMPRESSION: "",
          OTEL_EXPORTER_OTLP_LOGS_COMPRESSION: "",
          OTEL_EXPORTER_OTLP_CLIENT_KEY: "",
          OTEL_EXPORTER_OTLP_TRACES_CLIENT_KEY: "",
          OTEL_EXPORTER_OTLP_METRICS_CLIENT_KEY: "",
          OTEL_EXPORTER_OTLP_LOGS_CLIENT_KEY: "",
          OTEL_EXPORTER_OTLP_CLIENT_CERTIFICATE: "",
          OTEL_EXPORTER_OTLP_TRACES_CLIENT_CERTIFICATE: "",
          OTEL_EXPORTER_OTLP_METRICS_CLIENT_CERTIFICATE: "",
          OTEL_EXPORTER_OTLP_LOGS_CLIENT_CERTIFICATE: "",
          OTEL_EXPORTER_OTLP_PROTOCOL: "http/protobuf",
          OTEL_EXPORTER_OTLP_TRACES_PROTOCOL: "http/protobuf",
          OTEL_EXPORTER_OTLP_METRICS_PROTOCOL: "http/protobuf",
          OTEL_EXPORTER_OTLP_LOGS_PROTOCOL: "http/protobuf",
          OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE: "cumulative",
          OTEL_SEMCONV_STABILITY_OPT_IN: [],
        };
      function Un(t, e, n) {
        if (void 0 !== n[t]) {
          var r = String(n[t]);
          e[t] = "true" === r.toLowerCase();
        }
      }
      function jn(t, e, n, r, o) {
        if (
          (void 0 === r && (r = -1 / 0),
          void 0 === o && (o = 1 / 0),
          void 0 !== n[t])
        ) {
          var i = Number(n[t]);
          isNaN(i) || (e[t] = i < r ? r : i > o ? o : i);
        }
      }
      function Bn(t, e, n, r) {
        void 0 === r && (r = Ln);
        var o = n[t];
        "string" == typeof o &&
          (e[t] = o.split(r).map(function (t) {
            return t.trim();
          }));
      }
      var Fn = {
        ALL: p.ALL,
        VERBOSE: p.VERBOSE,
        DEBUG: p.DEBUG,
        INFO: p.INFO,
        WARN: p.WARN,
        ERROR: p.ERROR,
        NONE: p.NONE,
      };
      function Hn(t, e, n) {
        var r = n[t];
        if ("string" == typeof r) {
          var o = Fn[r.toUpperCase()];
          null != o && (e[t] = o);
        }
      }
      function Vn(t) {
        var e = {};
        for (var n in kn) {
          var r = n;
          if ("OTEL_LOG_LEVEL" === r) Hn(r, e, t);
          else if (Pn(r)) Un(r, e, t);
          else if (Nn(r)) jn(r, e, t);
          else if (In(r)) Bn(r, e, t);
          else {
            var o = t[r];
            null != o && (e[r] = String(o));
          }
        }
        return e;
      }
      function Gn() {
        var t = Vn(Ze);
        return Object.assign({}, kn, t);
      }
      var Xn,
        $n = (function () {
          function t() {
            var t = this;
            this._promise = new Promise(function (e, n) {
              (t._resolve = e), (t._reject = n);
            });
          }
          return (
            Object.defineProperty(t.prototype, "promise", {
              get: function () {
                return this._promise;
              },
              enumerable: !1,
              configurable: !0,
            }),
            (t.prototype.resolve = function (t) {
              this._resolve(t);
            }),
            (t.prototype.reject = function (t) {
              this._reject(t);
            }),
            t
          );
        })(),
        zn = (function () {
          function t(t, e) {
            (this._callback = t),
              (this._that = e),
              (this._isCalled = !1),
              (this._deferred = new $n());
          }
          return (
            Object.defineProperty(t.prototype, "isCalled", {
              get: function () {
                return this._isCalled;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "promise", {
              get: function () {
                return this._deferred.promise;
              },
              enumerable: !1,
              configurable: !0,
            }),
            (t.prototype.call = function () {
              for (var t, e = this, n = [], r = 0; r < arguments.length; r++)
                n[r] = arguments[r];
              if (!this._isCalled) {
                this._isCalled = !0;
                try {
                  Promise.resolve(
                    (t = this._callback).call.apply(
                      t,
                      (function (t, e, n) {
                        if (n || 2 === arguments.length)
                          for (var r, o = 0, i = e.length; o < i; o++)
                            (!r && o in e) ||
                              (r || (r = Array.prototype.slice.call(e, 0, o)),
                              (r[o] = e[o]));
                        return t.concat(r || Array.prototype.slice.call(e));
                      })(
                        [this._that],
                        (function (t, e) {
                          var n =
                            "function" == typeof Symbol && t[Symbol.iterator];
                          if (!n) return t;
                          var r,
                            o,
                            i = n.call(t),
                            a = [];
                          try {
                            for (
                              ;
                              (void 0 === e || e-- > 0) && !(r = i.next()).done;

                            )
                              a.push(r.value);
                          } catch (t) {
                            o = { error: t };
                          } finally {
                            try {
                              r && !r.done && (n = i.return) && n.call(i);
                            } finally {
                              if (o) throw o.error;
                            }
                          }
                          return a;
                        })(n),
                        !1
                      )
                    )
                  ).then(
                    function (t) {
                      return e._deferred.resolve(t);
                    },
                    function (t) {
                      return e._deferred.reject(t);
                    }
                  );
                } catch (t) {
                  this._deferred.reject(t);
                }
              }
              return this._deferred.promise;
            }),
            t
          );
        })(),
        qn = _("OpenTelemetry SDK Context Key SUPPRESS_TRACING");
      function Kn(t) {
        return !0 === t.getValue(qn);
      }
      !(function (t) {
        (t[(t.SUCCESS = 0)] = "SUCCESS"), (t[(t.FAILED = 1)] = "FAILED");
      })(Xn || (Xn = {}));
      function Wn(t) {
        try {
          !(function (t) {
            v.error(
              (function (t) {
                return "string" == typeof t
                  ? t
                  : JSON.stringify(
                      (function (t) {
                        for (var e = {}, n = t; null !== n; )
                          Object.getOwnPropertyNames(n).forEach(function (t) {
                            if (!e[t]) {
                              var r = n[t];
                              r && (e[t] = String(r));
                            }
                          }),
                            (n = Object.getPrototypeOf(n));
                        return e;
                      })(t)
                    );
              })(t)
            );
          })(t);
        } catch (t) {}
      }
      var Zn,
        Yn = (function () {
          function t(t, e) {
            (this._exporter = t),
              (this._isExporting = !1),
              (this._finishedSpans = []),
              (this._droppedSpansCount = 0);
            var n = Gn();
            (this._maxExportBatchSize =
              "number" == typeof (null == e ? void 0 : e.maxExportBatchSize)
                ? e.maxExportBatchSize
                : n.OTEL_BSP_MAX_EXPORT_BATCH_SIZE),
              (this._maxQueueSize =
                "number" == typeof (null == e ? void 0 : e.maxQueueSize)
                  ? e.maxQueueSize
                  : n.OTEL_BSP_MAX_QUEUE_SIZE),
              (this._scheduledDelayMillis =
                "number" == typeof (null == e ? void 0 : e.scheduledDelayMillis)
                  ? e.scheduledDelayMillis
                  : n.OTEL_BSP_SCHEDULE_DELAY),
              (this._exportTimeoutMillis =
                "number" == typeof (null == e ? void 0 : e.exportTimeoutMillis)
                  ? e.exportTimeoutMillis
                  : n.OTEL_BSP_EXPORT_TIMEOUT),
              (this._shutdownOnce = new zn(this._shutdown, this)),
              this._maxExportBatchSize > this._maxQueueSize &&
                (v.warn(
                  "BatchSpanProcessor: maxExportBatchSize must be smaller or equal to maxQueueSize, setting maxExportBatchSize to match maxQueueSize"
                ),
                (this._maxExportBatchSize = this._maxQueueSize));
          }
          return (
            (t.prototype.forceFlush = function () {
              return this._shutdownOnce.isCalled
                ? this._shutdownOnce.promise
                : this._flushAll();
            }),
            (t.prototype.onStart = function (t, e) {}),
            (t.prototype.onEnd = function (t) {
              this._shutdownOnce.isCalled ||
                (t.spanContext().traceFlags & M.SAMPLED &&
                  this._addToBuffer(t));
            }),
            (t.prototype.shutdown = function () {
              return this._shutdownOnce.call();
            }),
            (t.prototype._shutdown = function () {
              var t = this;
              return Promise.resolve()
                .then(function () {
                  return t.onShutdown();
                })
                .then(function () {
                  return t._flushAll();
                })
                .then(function () {
                  return t._exporter.shutdown();
                });
            }),
            (t.prototype._addToBuffer = function (t) {
              if (this._finishedSpans.length >= this._maxQueueSize)
                return (
                  0 === this._droppedSpansCount &&
                    v.debug("maxQueueSize reached, dropping spans"),
                  void this._droppedSpansCount++
                );
              this._droppedSpansCount > 0 &&
                (v.warn(
                  "Dropped " +
                    this._droppedSpansCount +
                    " spans because maxQueueSize reached"
                ),
                (this._droppedSpansCount = 0)),
                this._finishedSpans.push(t),
                this._maybeStartTimer();
            }),
            (t.prototype._flushAll = function () {
              var t = this;
              return new Promise(function (e, n) {
                for (
                  var r = [],
                    o = 0,
                    i = Math.ceil(
                      t._finishedSpans.length / t._maxExportBatchSize
                    );
                  o < i;
                  o++
                )
                  r.push(t._flushOneBatch());
                Promise.all(r)
                  .then(function () {
                    e();
                  })
                  .catch(n);
              });
            }),
            (t.prototype._flushOneBatch = function () {
              var t = this;
              return (
                this._clearTimer(),
                0 === this._finishedSpans.length
                  ? Promise.resolve()
                  : new Promise(function (e, n) {
                      var r = setTimeout(function () {
                        n(new Error("Timeout"));
                      }, t._exportTimeoutMillis);
                      T.with(T.active().setValue(qn, !0), function () {
                        var o;
                        t._finishedSpans.length <= t._maxExportBatchSize
                          ? ((o = t._finishedSpans), (t._finishedSpans = []))
                          : (o = t._finishedSpans.splice(
                              0,
                              t._maxExportBatchSize
                            ));
                        for (
                          var i = function () {
                              return t._exporter.export(o, function (t) {
                                var o;
                                clearTimeout(r),
                                  t.code === Xn.SUCCESS
                                    ? e()
                                    : n(
                                        null !== (o = t.error) && void 0 !== o
                                          ? o
                                          : new Error(
                                              "BatchSpanProcessor: span export failed"
                                            )
                                      );
                              });
                            },
                            a = null,
                            s = 0,
                            u = o.length;
                          s < u;
                          s++
                        ) {
                          var c = o[s];
                          c.resource.asyncAttributesPending &&
                            c.resource.waitForAsyncAttributes &&
                            (null != a || (a = []),
                            a.push(c.resource.waitForAsyncAttributes()));
                        }
                        null === a
                          ? i()
                          : Promise.all(a).then(i, function (t) {
                              Wn(t), n(t);
                            });
                      });
                    })
              );
            }),
            (t.prototype._maybeStartTimer = function () {
              var t = this;
              if (!this._isExporting) {
                var e = function () {
                  (t._isExporting = !0),
                    t
                      ._flushOneBatch()
                      .finally(function () {
                        (t._isExporting = !1),
                          t._finishedSpans.length > 0 &&
                            (t._clearTimer(), t._maybeStartTimer());
                      })
                      .catch(function (e) {
                        (t._isExporting = !1), Wn(e);
                      });
                };
                if (this._finishedSpans.length >= this._maxExportBatchSize)
                  return e();
                void 0 === this._timer &&
                  ((this._timer = setTimeout(function () {
                    return e();
                  }, this._scheduledDelayMillis)),
                  this._timer);
              }
            }),
            (t.prototype._clearTimer = function () {
              void 0 !== this._timer &&
                (clearTimeout(this._timer), (this._timer = void 0));
            }),
            t
          );
        })(),
        Qn = (function () {
          var t = function (e, n) {
            return (
              (t =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (t, e) {
                    t.__proto__ = e;
                  }) ||
                function (t, e) {
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                }),
              t(e, n)
            );
          };
          return function (e, n) {
            if ("function" != typeof n && null !== n)
              throw new TypeError(
                "Class extends value " +
                  String(n) +
                  " is not a constructor or null"
              );
            function r() {
              this.constructor = e;
            }
            t(e, n),
              (e.prototype =
                null === n
                  ? Object.create(n)
                  : ((r.prototype = n.prototype), new r()));
          };
        })(),
        Jn = (function (t) {
          function e(e, n) {
            var r = t.call(this, e, n) || this;
            return r.onInit(n), r;
          }
          return (
            Qn(e, t),
            (e.prototype.onInit = function (t) {
              var e = this;
              !0 !== (null == t ? void 0 : t.disableAutoFlushOnDocumentHide) &&
                "undefined" != typeof document &&
                ((this._visibilityChangeListener = function () {
                  "hidden" === document.visibilityState && e.forceFlush();
                }),
                (this._pageHideListener = function () {
                  e.forceFlush();
                }),
                document.addEventListener(
                  "visibilitychange",
                  this._visibilityChangeListener
                ),
                document.addEventListener("pagehide", this._pageHideListener));
            }),
            (e.prototype.onShutdown = function () {
              "undefined" != typeof document &&
                (this._visibilityChangeListener &&
                  document.removeEventListener(
                    "visibilitychange",
                    this._visibilityChangeListener
                  ),
                this._pageHideListener &&
                  document.removeEventListener(
                    "pagehide",
                    this._pageHideListener
                  ));
            }),
            e
          );
        })(Yn);
      !(function (t) {
        (t[(t.NOT_RECORD = 0)] = "NOT_RECORD"),
          (t[(t.RECORD = 1)] = "RECORD"),
          (t[(t.RECORD_AND_SAMPLED = 2)] = "RECORD_AND_SAMPLED");
      })(Zn || (Zn = {}));
      var tr,
        er,
        nr = (function () {
          function t() {}
          return (
            (t.prototype.shouldSample = function () {
              return { decision: Zn.NOT_RECORD };
            }),
            (t.prototype.toString = function () {
              return "AlwaysOffSampler";
            }),
            t
          );
        })(),
        rr = (function () {
          function t() {}
          return (
            (t.prototype.shouldSample = function () {
              return { decision: Zn.RECORD_AND_SAMPLED };
            }),
            (t.prototype.toString = function () {
              return "AlwaysOnSampler";
            }),
            t
          );
        })(),
        or = (function () {
          function t(t) {
            void 0 === t && (t = 0),
              (this._ratio = t),
              (this._ratio = this._normalize(t)),
              (this._upperBound = Math.floor(4294967295 * this._ratio));
          }
          return (
            (t.prototype.shouldSample = function (t, e) {
              return {
                decision:
                  Q(e) && this._accumulate(e) < this._upperBound
                    ? Zn.RECORD_AND_SAMPLED
                    : Zn.NOT_RECORD,
              };
            }),
            (t.prototype.toString = function () {
              return "TraceIdRatioBased{" + this._ratio + "}";
            }),
            (t.prototype._normalize = function (t) {
              return "number" != typeof t || isNaN(t)
                ? 0
                : t >= 1
                ? 1
                : t <= 0
                ? 0
                : t;
            }),
            (t.prototype._accumulate = function (t) {
              for (var e = 0, n = 0; n < t.length / 8; n++) {
                var r = 8 * n;
                e = (e ^ parseInt(t.slice(r, r + 8), 16)) >>> 0;
              }
              return e;
            }),
            t
          );
        })(),
        ir = "[object Object]",
        ar = "[object Null]",
        sr = "[object Undefined]",
        ur = Function.prototype.toString,
        cr = ur.call(Object),
        lr =
          ((tr = Object.getPrototypeOf),
          (er = Object),
          function (t) {
            return tr(er(t));
          }),
        pr = Object.prototype,
        fr = pr.hasOwnProperty,
        dr = Symbol ? Symbol.toStringTag : void 0,
        hr = pr.toString;
      function vr(t) {
        if (
          !(function (t) {
            return null != t && "object" == typeof t;
          })(t) ||
          (function (t) {
            return null == t
              ? void 0 === t
                ? sr
                : ar
              : dr && dr in Object(t)
              ? (function (t) {
                  var e = fr.call(t, dr),
                    n = t[dr],
                    r = !1;
                  try {
                    (t[dr] = void 0), (r = !0);
                  } catch (t) {}
                  var o = hr.call(t);
                  return r && (e ? (t[dr] = n) : delete t[dr]), o;
                })(t)
              : (function (t) {
                  return hr.call(t);
                })(t);
          })(t) !== ir
        )
          return !1;
        var e = lr(t);
        if (null === e) return !0;
        var n = fr.call(e, "constructor") && e.constructor;
        return "function" == typeof n && n instanceof n && ur.call(n) === cr;
      }
      function _r(t) {
        return yr(t) ? t.slice() : t;
      }
      function mr(t, e, n, r) {
        var o;
        if ((void 0 === n && (n = 0), !(n > 20))) {
          if ((n++, Tr(t) || Tr(e) || br(e))) o = _r(e);
          else if (yr(t)) {
            if (((o = t.slice()), yr(e)))
              for (var i = 0, a = e.length; i < a; i++) o.push(_r(e[i]));
            else if (Er(e))
              for (i = 0, a = (s = Object.keys(e)).length; i < a; i++)
                o[(u = s[i])] = _r(e[u]);
          } else if (Er(t))
            if (Er(e)) {
              if (
                !(function (t, e) {
                  return !(!vr(t) || !vr(e));
                })(t, e)
              )
                return e;
              var s;
              for (
                o = Object.assign({}, t),
                  i = 0,
                  a = (s = Object.keys(e)).length;
                i < a;
                i++
              ) {
                var u,
                  c = e[(u = s[i])];
                if (Tr(c)) void 0 === c ? delete o[u] : (o[u] = c);
                else {
                  var l = o[u],
                    p = c;
                  if (gr(t, u, r) || gr(e, u, r)) delete o[u];
                  else {
                    if (Er(l) && Er(p)) {
                      var f = r.get(l) || [],
                        d = r.get(p) || [];
                      f.push({ obj: t, key: u }),
                        d.push({ obj: e, key: u }),
                        r.set(l, f),
                        r.set(p, d);
                    }
                    o[u] = mr(o[u], c, n, r);
                  }
                }
              }
            } else o = e;
          return o;
        }
      }
      function gr(t, e, n) {
        for (var r = n.get(t[e]) || [], o = 0, i = r.length; o < i; o++) {
          var a = r[o];
          if (a.key === e && a.obj === t) return !0;
        }
        return !1;
      }
      function yr(t) {
        return Array.isArray(t);
      }
      function br(t) {
        return "function" == typeof t;
      }
      function Er(t) {
        return !Tr(t) && !yr(t) && !br(t) && "object" == typeof t;
      }
      function Tr(t) {
        return (
          "string" == typeof t ||
          "number" == typeof t ||
          "boolean" == typeof t ||
          void 0 === t ||
          t instanceof Date ||
          t instanceof RegExp ||
          null === t
        );
      }
      var wr = (function () {
          function t(t) {
            var e;
            void 0 === t && (t = {}),
              (this._propagators =
                null !== (e = t.propagators) && void 0 !== e ? e : []),
              (this._fields = Array.from(
                new Set(
                  this._propagators
                    .map(function (t) {
                      return "function" == typeof t.fields ? t.fields() : [];
                    })
                    .reduce(function (t, e) {
                      return t.concat(e);
                    }, [])
                )
              ));
          }
          return (
            (t.prototype.inject = function (t, e, n) {
              var r, o;
              try {
                for (
                  var i = (function (t) {
                      var e = "function" == typeof Symbol && Symbol.iterator,
                        n = e && t[e],
                        r = 0;
                      if (n) return n.call(t);
                      if (t && "number" == typeof t.length)
                        return {
                          next: function () {
                            return (
                              t && r >= t.length && (t = void 0),
                              { value: t && t[r++], done: !t }
                            );
                          },
                        };
                      throw new TypeError(
                        e
                          ? "Object is not iterable."
                          : "Symbol.iterator is not defined."
                      );
                    })(this._propagators),
                    a = i.next();
                  !a.done;
                  a = i.next()
                ) {
                  var s = a.value;
                  try {
                    s.inject(t, e, n);
                  } catch (t) {
                    v.warn(
                      "Failed to inject with " +
                        s.constructor.name +
                        ". Err: " +
                        t.message
                    );
                  }
                }
              } catch (t) {
                r = { error: t };
              } finally {
                try {
                  a && !a.done && (o = i.return) && o.call(i);
                } finally {
                  if (r) throw r.error;
                }
              }
            }),
            (t.prototype.extract = function (t, e, n) {
              return this._propagators.reduce(function (t, r) {
                try {
                  return r.extract(t, e, n);
                } catch (t) {
                  v.warn(
                    "Failed to extract with " +
                      r.constructor.name +
                      ". Err: " +
                      t.message
                  );
                }
                return t;
              }, t);
            }),
            (t.prototype.fields = function () {
              return this._fields.slice();
            }),
            t
          );
        })(),
        Sr = "[_0-9a-z-*/]",
        Or = new RegExp(
          "^(?:[a-z]" +
            Sr +
            "{0,255}|[a-z0-9]" +
            Sr +
            "{0,240}@[a-z]" +
            Sr +
            "{0,13})$"
        ),
        Ar = /^[ -~]{0,255}[!-~]$/,
        Lr = /,|=/,
        Rr = (function () {
          function t(t) {
            (this._internalState = new Map()), t && this._parse(t);
          }
          return (
            (t.prototype.set = function (t, e) {
              var n = this._clone();
              return (
                n._internalState.has(t) && n._internalState.delete(t),
                n._internalState.set(t, e),
                n
              );
            }),
            (t.prototype.unset = function (t) {
              var e = this._clone();
              return e._internalState.delete(t), e;
            }),
            (t.prototype.get = function (t) {
              return this._internalState.get(t);
            }),
            (t.prototype.serialize = function () {
              var t = this;
              return this._keys()
                .reduce(function (e, n) {
                  return e.push(n + "=" + t.get(n)), e;
                }, [])
                .join(",");
            }),
            (t.prototype._parse = function (t) {
              t.length > 512 ||
                ((this._internalState = t
                  .split(",")
                  .reverse()
                  .reduce(function (t, e) {
                    var n = e.trim(),
                      r = n.indexOf("=");
                    if (-1 !== r) {
                      var o = n.slice(0, r),
                        i = n.slice(r + 1, e.length);
                      (function (t) {
                        return Or.test(t);
                      })(o) &&
                        (function (t) {
                          return Ar.test(t) && !Lr.test(t);
                        })(i) &&
                        t.set(o, i);
                    }
                    return t;
                  }, new Map())),
                this._internalState.size > 32 &&
                  (this._internalState = new Map(
                    Array.from(this._internalState.entries())
                      .reverse()
                      .slice(0, 32)
                  )));
            }),
            (t.prototype._keys = function () {
              return Array.from(this._internalState.keys()).reverse();
            }),
            (t.prototype._clone = function () {
              var e = new t();
              return (e._internalState = new Map(this._internalState)), e;
            }),
            t
          );
        })(),
        Pr = "traceparent",
        Cr = "tracestate",
        Nr = new RegExp(
          "^\\s?((?!ff)[\\da-f]{2})-((?![0]{32})[\\da-f]{32})-((?![0]{16})[\\da-f]{16})-([\\da-f]{2})(-.*)?\\s?$"
        ),
        xr = (function () {
          function t() {}
          return (
            (t.prototype.inject = function (t, e, n) {
              var r = ct.getSpanContext(t);
              if (r && !Kn(t) && J(r)) {
                var o =
                  "00-" +
                  r.traceId +
                  "-" +
                  r.spanId +
                  "-0" +
                  Number(r.traceFlags || M.NONE).toString(16);
                n.set(e, Pr, o),
                  r.traceState && n.set(e, Cr, r.traceState.serialize());
              }
            }),
            (t.prototype.extract = function (t, e, n) {
              var r = n.get(e, Pr);
              if (!r) return t;
              var o = Array.isArray(r) ? r[0] : r;
              if ("string" != typeof o) return t;
              var i = (function (t) {
                var e = Nr.exec(t);
                return e
                  ? "00" === e[1] && e[5]
                    ? null
                    : {
                        traceId: e[2],
                        spanId: e[3],
                        traceFlags: parseInt(e[4], 16),
                      }
                  : null;
              })(o);
              if (!i) return t;
              i.isRemote = !0;
              var a = n.get(e, Cr);
              if (a) {
                var s = Array.isArray(a) ? a.join(",") : a;
                i.traceState = new Rr("string" == typeof s ? s : void 0);
              }
              return ct.setSpanContext(t, i);
            }),
            (t.prototype.fields = function () {
              return [Pr, Cr];
            }),
            t
          );
        })(),
        Ir = "baggage";
      var Dr,
        Mr = (function () {
          function t() {}
          return (
            (t.prototype.inject = function (t, e, n) {
              var r = j.getBaggage(t);
              if (r && !Kn(t)) {
                var o = (function (t) {
                    return t.getAllEntries().map(function (t) {
                      var e = (function (t, e) {
                          var n =
                            "function" == typeof Symbol && t[Symbol.iterator];
                          if (!n) return t;
                          var r,
                            o,
                            i = n.call(t),
                            a = [];
                          try {
                            for (
                              ;
                              (void 0 === e || e-- > 0) && !(r = i.next()).done;

                            )
                              a.push(r.value);
                          } catch (t) {
                            o = { error: t };
                          } finally {
                            try {
                              r && !r.done && (n = i.return) && n.call(i);
                            } finally {
                              if (o) throw o.error;
                            }
                          }
                          return a;
                        })(t, 2),
                        n = e[0],
                        r = e[1],
                        o =
                          encodeURIComponent(n) +
                          "=" +
                          encodeURIComponent(r.value);
                      return (
                        void 0 !== r.metadata &&
                          (o += ";" + r.metadata.toString()),
                        o
                      );
                    });
                  })(r)
                    .filter(function (t) {
                      return t.length <= 4096;
                    })
                    .slice(0, 180),
                  i = (function (t) {
                    return t.reduce(function (t, e) {
                      var n = t + ("" !== t ? "," : "") + e;
                      return n.length > 8192 ? t : n;
                    }, "");
                  })(o);
                i.length > 0 && n.set(e, Ir, i);
              }
            }),
            (t.prototype.extract = function (t, e, n) {
              var r = n.get(e, Ir),
                o = Array.isArray(r) ? r.join(",") : r;
              if (!o) return t;
              var i = {};
              return 0 === o.length
                ? t
                : (o.split(",").forEach(function (t) {
                    var e = (function (t) {
                      var e = t.split(";");
                      if (!(e.length <= 0)) {
                        var n = e.shift();
                        if (n) {
                          var r = n.indexOf("=");
                          if (!(r <= 0)) {
                            var o,
                              i,
                              a = decodeURIComponent(n.substring(0, r).trim()),
                              s = decodeURIComponent(n.substring(r + 1).trim());
                            return (
                              e.length > 0 &&
                                ("string" != typeof (i = e.join(";")) &&
                                  (I.error(
                                    "Cannot create baggage metadata from unknown type: " +
                                      typeof i
                                  ),
                                  (i = "")),
                                (o = {
                                  __TYPE__: x,
                                  toString: function () {
                                    return i;
                                  },
                                })),
                              { key: a, value: s, metadata: o }
                            );
                          }
                        }
                      }
                    })(t);
                    if (e) {
                      var n = { value: e.value };
                      e.metadata && (n.metadata = e.metadata), (i[e.key] = n);
                    }
                  }),
                  0 === Object.entries(i).length
                    ? t
                    : j.setBaggage(t, j.createBaggage(i)));
            }),
            (t.prototype.fields = function () {
              return [Ir];
            }),
            t
          );
        })();
      !(function (t) {
        (t[(t.NOT_RECORD = 0)] = "NOT_RECORD"),
          (t[(t.RECORD = 1)] = "RECORD"),
          (t[(t.RECORD_AND_SAMPLED = 2)] = "RECORD_AND_SAMPLED");
      })(Dr || (Dr = {}));
      var kr,
        Ur = function (t) {
          var e = "function" == typeof Symbol && Symbol.iterator,
            n = e && t[e],
            r = 0;
          if (n) return n.call(t);
          if (t && "number" == typeof t.length)
            return {
              next: function () {
                return (
                  t && r >= t.length && (t = void 0),
                  { value: t && t[r++], done: !t }
                );
              },
            };
          throw new TypeError(
            e ? "Object is not iterable." : "Symbol.iterator is not defined."
          );
        },
        jr = function (t, e) {
          var n = "function" == typeof Symbol && t[Symbol.iterator];
          if (!n) return t;
          var r,
            o,
            i = n.call(t),
            a = [];
          try {
            for (; (void 0 === e || e-- > 0) && !(r = i.next()).done; )
              a.push(r.value);
          } catch (t) {
            o = { error: t };
          } finally {
            try {
              r && !r.done && (n = i.return) && n.call(i);
            } finally {
              if (o) throw o.error;
            }
          }
          return a;
        };
      function Br(t) {
        var e,
          n,
          r = {};
        if ("object" != typeof t || null == t) return r;
        try {
          for (
            var o = Ur(Object.entries(t)), i = o.next();
            !i.done;
            i = o.next()
          ) {
            var a = jr(i.value, 2),
              s = a[0],
              u = a[1];
            Fr(s)
              ? Hr(u)
                ? Array.isArray(u)
                  ? (r[s] = u.slice())
                  : (r[s] = u)
                : v.warn("Invalid attribute value set for key: " + s)
              : v.warn("Invalid attribute key: " + s);
          }
        } catch (t) {
          e = { error: t };
        } finally {
          try {
            i && !i.done && (n = o.return) && n.call(o);
          } finally {
            if (e) throw e.error;
          }
        }
        return r;
      }
      function Fr(t) {
        return "string" == typeof t && t.length > 0;
      }
      function Hr(t) {
        return (
          null == t ||
          (Array.isArray(t)
            ? (function (t) {
                var e, n, r;
                try {
                  for (var o = Ur(t), i = o.next(); !i.done; i = o.next()) {
                    var a = i.value;
                    if (null != a) {
                      if (!r) {
                        if (Vr(a)) {
                          r = typeof a;
                          continue;
                        }
                        return !1;
                      }
                      if (typeof a !== r) return !1;
                    }
                  }
                } catch (t) {
                  e = { error: t };
                } finally {
                  try {
                    i && !i.done && (n = o.return) && n.call(o);
                  } finally {
                    if (e) throw e.error;
                  }
                }
                return !0;
              })(t)
            : Vr(t))
        );
      }
      function Vr(t) {
        switch (typeof t) {
          case "number":
          case "boolean":
          case "string":
            return !0;
        }
        return !1;
      }
      !(function (t) {
        (t[(t.UNSET = 0)] = "UNSET"),
          (t[(t.OK = 1)] = "OK"),
          (t[(t.ERROR = 2)] = "ERROR");
      })(kr || (kr = {}));
      var Gr = function () {
          return (
            (Gr =
              Object.assign ||
              function (t) {
                for (var e, n = 1, r = arguments.length; n < r; n++)
                  for (var o in (e = arguments[n]))
                    Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
                return t;
              }),
            Gr.apply(this, arguments)
          );
        },
        Xr = function (t, e) {
          var n = "function" == typeof Symbol && t[Symbol.iterator];
          if (!n) return t;
          var r,
            o,
            i = n.call(t),
            a = [];
          try {
            for (; (void 0 === e || e-- > 0) && !(r = i.next()).done; )
              a.push(r.value);
          } catch (t) {
            o = { error: t };
          } finally {
            try {
              r && !r.done && (n = i.return) && n.call(i);
            } finally {
              if (o) throw o.error;
            }
          }
          return a;
        },
        $r = (function () {
          function t(t, e, n, r, o, i, a, s, u, c) {
            void 0 === a && (a = []),
              (this.attributes = {}),
              (this.links = []),
              (this.events = []),
              (this._droppedAttributesCount = 0),
              (this._droppedEventsCount = 0),
              (this._droppedLinksCount = 0),
              (this.status = { code: kr.UNSET }),
              (this.endTime = [0, 0]),
              (this._ended = !1),
              (this._duration = [-1, -1]),
              (this.name = n),
              (this._spanContext = r),
              (this.parentSpanId = i),
              (this.kind = o),
              (this.links = a);
            var l = Date.now();
            (this._performanceStartTime = Pe.now()),
              (this._performanceOffset =
                l - (this._performanceStartTime + Ie())),
              (this._startTimeProvided = null != s),
              (this.startTime = this._getTime(null != s ? s : l)),
              (this.resource = t.resource),
              (this.instrumentationLibrary = t.instrumentationLibrary),
              (this._spanLimits = t.getSpanLimits()),
              (this._attributeValueLengthLimit =
                this._spanLimits.attributeValueLengthLimit || 0),
              null != c && this.setAttributes(c),
              (this._spanProcessor = t.getActiveSpanProcessor()),
              this._spanProcessor.onStart(this, e);
          }
          return (
            (t.prototype.spanContext = function () {
              return this._spanContext;
            }),
            (t.prototype.setAttribute = function (t, e) {
              return null == e || this._isSpanEnded()
                ? this
                : 0 === t.length
                ? (v.warn("Invalid attribute key: " + t), this)
                : Hr(e)
                ? Object.keys(this.attributes).length >=
                    this._spanLimits.attributeCountLimit &&
                  !Object.prototype.hasOwnProperty.call(this.attributes, t)
                  ? (this._droppedAttributesCount++, this)
                  : ((this.attributes[t] = this._truncateToSize(e)), this)
                : (v.warn("Invalid attribute value set for key: " + t), this);
            }),
            (t.prototype.setAttributes = function (t) {
              var e, n;
              try {
                for (
                  var r = (function (t) {
                      var e = "function" == typeof Symbol && Symbol.iterator,
                        n = e && t[e],
                        r = 0;
                      if (n) return n.call(t);
                      if (t && "number" == typeof t.length)
                        return {
                          next: function () {
                            return (
                              t && r >= t.length && (t = void 0),
                              { value: t && t[r++], done: !t }
                            );
                          },
                        };
                      throw new TypeError(
                        e
                          ? "Object is not iterable."
                          : "Symbol.iterator is not defined."
                      );
                    })(Object.entries(t)),
                    o = r.next();
                  !o.done;
                  o = r.next()
                ) {
                  var i = Xr(o.value, 2),
                    a = i[0],
                    s = i[1];
                  this.setAttribute(a, s);
                }
              } catch (t) {
                e = { error: t };
              } finally {
                try {
                  o && !o.done && (n = r.return) && n.call(r);
                } finally {
                  if (e) throw e.error;
                }
              }
              return this;
            }),
            (t.prototype.addEvent = function (t, e, n) {
              if (this._isSpanEnded()) return this;
              if (0 === this._spanLimits.eventCountLimit)
                return (
                  v.warn("No events allowed."), this._droppedEventsCount++, this
                );
              this.events.length >= this._spanLimits.eventCountLimit &&
                (0 === this._droppedEventsCount &&
                  v.debug("Dropping extra events."),
                this.events.shift(),
                this._droppedEventsCount++),
                je(e) && (je(n) || (n = e), (e = void 0));
              var r = Br(e);
              return (
                this.events.push({
                  name: t,
                  attributes: r,
                  time: this._getTime(n),
                  droppedAttributesCount: 0,
                }),
                this
              );
            }),
            (t.prototype.addLink = function (t) {
              return this.links.push(t), this;
            }),
            (t.prototype.addLinks = function (t) {
              var e;
              return (
                (e = this.links).push.apply(
                  e,
                  (function (t, e, n) {
                    if (n || 2 === arguments.length)
                      for (var r, o = 0, i = e.length; o < i; o++)
                        (!r && o in e) ||
                          (r || (r = Array.prototype.slice.call(e, 0, o)),
                          (r[o] = e[o]));
                    return t.concat(r || Array.prototype.slice.call(e));
                  })([], Xr(t), !1)
                ),
                this
              );
            }),
            (t.prototype.setStatus = function (t) {
              return (
                this._isSpanEnded() ||
                  ((this.status = Gr({}, t)),
                  null != this.status.message &&
                    "string" != typeof t.message &&
                    (v.warn(
                      "Dropping invalid status.message of type '" +
                        typeof t.message +
                        "', expected 'string'"
                    ),
                    delete this.status.message)),
                this
              );
            }),
            (t.prototype.updateName = function (t) {
              return this._isSpanEnded() || (this.name = t), this;
            }),
            (t.prototype.end = function (t) {
              this._isSpanEnded()
                ? v.error(
                    this.name +
                      " " +
                      this._spanContext.traceId +
                      "-" +
                      this._spanContext.spanId +
                      " - You can only call end() on a span once."
                  )
                : ((this._ended = !0),
                  (this.endTime = this._getTime(t)),
                  (this._duration = (function (t, e) {
                    var n = e[0] - t[0],
                      r = e[1] - t[1];
                    return r < 0 && ((n -= 1), (r += Ne)), [n, r];
                  })(this.startTime, this.endTime)),
                  this._duration[0] < 0 &&
                    (v.warn(
                      "Inconsistent start and end time, startTime > endTime. Setting span duration to 0ms.",
                      this.startTime,
                      this.endTime
                    ),
                    (this.endTime = this.startTime.slice()),
                    (this._duration = [0, 0])),
                  this._droppedEventsCount > 0 &&
                    v.warn(
                      "Dropped " +
                        this._droppedEventsCount +
                        " events because eventCountLimit reached"
                    ),
                  this._spanProcessor.onEnd(this));
            }),
            (t.prototype._getTime = function (t) {
              if ("number" == typeof t && t < Pe.now())
                return De(t + this._performanceOffset);
              if ("number" == typeof t) return xe(t);
              if (t instanceof Date) return xe(t.getTime());
              if (Ue(t)) return t;
              if (this._startTimeProvided) return xe(Date.now());
              var e = Pe.now() - this._performanceStartTime;
              return Be(this.startTime, xe(e));
            }),
            (t.prototype.isRecording = function () {
              return !1 === this._ended;
            }),
            (t.prototype.recordException = function (t, e) {
              var n = {};
              "string" == typeof t
                ? (n[fe] = t)
                : t &&
                  (t.code
                    ? (n[pe] = t.code.toString())
                    : t.name && (n[pe] = t.name),
                  t.message && (n[fe] = t.message),
                  t.stack && (n[de] = t.stack)),
                n[pe] || n[fe]
                  ? this.addEvent("exception", n, e)
                  : v.warn("Failed to record an exception " + t);
            }),
            Object.defineProperty(t.prototype, "duration", {
              get: function () {
                return this._duration;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "ended", {
              get: function () {
                return this._ended;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "droppedAttributesCount", {
              get: function () {
                return this._droppedAttributesCount;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "droppedEventsCount", {
              get: function () {
                return this._droppedEventsCount;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "droppedLinksCount", {
              get: function () {
                return this._droppedLinksCount;
              },
              enumerable: !1,
              configurable: !0,
            }),
            (t.prototype._isSpanEnded = function () {
              return (
                this._ended &&
                  v.warn(
                    "Can not execute the operation on ended Span {traceId: " +
                      this._spanContext.traceId +
                      ", spanId: " +
                      this._spanContext.spanId +
                      "}"
                  ),
                this._ended
              );
            }),
            (t.prototype._truncateToLimitUtil = function (t, e) {
              return t.length <= e ? t : t.substr(0, e);
            }),
            (t.prototype._truncateToSize = function (t) {
              var e = this,
                n = this._attributeValueLengthLimit;
              return n <= 0
                ? (v.warn("Attribute value limit must be positive, got " + n),
                  t)
                : "string" == typeof t
                ? this._truncateToLimitUtil(t, n)
                : Array.isArray(t)
                ? t.map(function (t) {
                    return "string" == typeof t
                      ? e._truncateToLimitUtil(t, n)
                      : t;
                  })
                : t;
            }),
            t
          );
        })(),
        zr = (function () {
          function t(t) {
            var e, n, r, o;
            (this._root = t.root),
              this._root ||
                (Wn(
                  new Error(
                    "ParentBasedSampler must have a root sampler configured"
                  )
                ),
                (this._root = new rr())),
              (this._remoteParentSampled =
                null !== (e = t.remoteParentSampled) && void 0 !== e
                  ? e
                  : new rr()),
              (this._remoteParentNotSampled =
                null !== (n = t.remoteParentNotSampled) && void 0 !== n
                  ? n
                  : new nr()),
              (this._localParentSampled =
                null !== (r = t.localParentSampled) && void 0 !== r
                  ? r
                  : new rr()),
              (this._localParentNotSampled =
                null !== (o = t.localParentNotSampled) && void 0 !== o
                  ? o
                  : new nr());
          }
          return (
            (t.prototype.shouldSample = function (t, e, n, r, o, i) {
              var a = ct.getSpanContext(t);
              return a && J(a)
                ? a.isRemote
                  ? a.traceFlags & M.SAMPLED
                    ? this._remoteParentSampled.shouldSample(t, e, n, r, o, i)
                    : this._remoteParentNotSampled.shouldSample(
                        t,
                        e,
                        n,
                        r,
                        o,
                        i
                      )
                  : a.traceFlags & M.SAMPLED
                  ? this._localParentSampled.shouldSample(t, e, n, r, o, i)
                  : this._localParentNotSampled.shouldSample(t, e, n, r, o, i)
                : this._root.shouldSample(t, e, n, r, o, i);
            }),
            (t.prototype.toString = function () {
              return (
                "ParentBased{root=" +
                this._root.toString() +
                ", remoteParentSampled=" +
                this._remoteParentSampled.toString() +
                ", remoteParentNotSampled=" +
                this._remoteParentNotSampled.toString() +
                ", localParentSampled=" +
                this._localParentSampled.toString() +
                ", localParentNotSampled=" +
                this._localParentNotSampled.toString() +
                "}"
              );
            }),
            t
          );
        })(),
        qr = Gn(),
        Kr = _n.AlwaysOn,
        Wr = 1;
      function Zr() {
        var t = Gn();
        return {
          sampler: Yr(qr),
          forceFlushTimeoutMillis: 3e4,
          generalLimits: {
            attributeValueLengthLimit: t.OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT,
            attributeCountLimit: t.OTEL_ATTRIBUTE_COUNT_LIMIT,
          },
          spanLimits: {
            attributeValueLengthLimit: t.OTEL_SPAN_ATTRIBUTE_VALUE_LENGTH_LIMIT,
            attributeCountLimit: t.OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT,
            linkCountLimit: t.OTEL_SPAN_LINK_COUNT_LIMIT,
            eventCountLimit: t.OTEL_SPAN_EVENT_COUNT_LIMIT,
            attributePerEventCountLimit:
              t.OTEL_SPAN_ATTRIBUTE_PER_EVENT_COUNT_LIMIT,
            attributePerLinkCountLimit:
              t.OTEL_SPAN_ATTRIBUTE_PER_LINK_COUNT_LIMIT,
          },
        };
      }
      function Yr(t) {
        switch ((void 0 === t && (t = Gn()), t.OTEL_TRACES_SAMPLER)) {
          case _n.AlwaysOn:
            return new rr();
          case _n.AlwaysOff:
            return new nr();
          case _n.ParentBasedAlwaysOn:
            return new zr({ root: new rr() });
          case _n.ParentBasedAlwaysOff:
            return new zr({ root: new nr() });
          case _n.TraceIdRatio:
            return new or(Qr(t));
          case _n.ParentBasedTraceIdRatio:
            return new zr({ root: new or(Qr(t)) });
          default:
            return (
              v.error(
                'OTEL_TRACES_SAMPLER value "' +
                  t.OTEL_TRACES_SAMPLER +
                  " invalid, defaulting to " +
                  Kr +
                  '".'
              ),
              new rr()
            );
        }
      }
      function Qr(t) {
        if (
          void 0 === t.OTEL_TRACES_SAMPLER_ARG ||
          "" === t.OTEL_TRACES_SAMPLER_ARG
        )
          return (
            v.error(
              "OTEL_TRACES_SAMPLER_ARG is blank, defaulting to " + Wr + "."
            ),
            Wr
          );
        var e = Number(t.OTEL_TRACES_SAMPLER_ARG);
        return isNaN(e)
          ? (v.error(
              "OTEL_TRACES_SAMPLER_ARG=" +
                t.OTEL_TRACES_SAMPLER_ARG +
                " was given, but it is invalid, defaulting to " +
                Wr +
                "."
            ),
            Wr)
          : e < 0 || e > 1
          ? (v.error(
              "OTEL_TRACES_SAMPLER_ARG=" +
                t.OTEL_TRACES_SAMPLER_ARG +
                " was given, but it is out of range ([0..1]), defaulting to " +
                Wr +
                "."
            ),
            Wr)
          : e;
      }
      var Jr = function () {
          (this.generateTraceId = eo(16)), (this.generateSpanId = eo(8));
        },
        to = Array(32);
      function eo(t) {
        return function () {
          for (var e = 0; e < 2 * t; e++)
            (to[e] = Math.floor(16 * Math.random()) + 48),
              to[e] >= 58 && (to[e] += 39);
          return String.fromCharCode.apply(null, to.slice(0, 2 * t));
        };
      }
      var no,
        ro = (function () {
          function t(t, e, n) {
            this._tracerProvider = n;
            var r,
              o,
              i,
              a,
              s =
                ((r = e),
                (o = { sampler: Yr() }),
                (i = Zr()),
                ((a = Object.assign({}, i, o, r)).generalLimits = Object.assign(
                  {},
                  i.generalLimits,
                  r.generalLimits || {}
                )),
                (a.spanLimits = Object.assign(
                  {},
                  i.spanLimits,
                  r.spanLimits || {}
                )),
                a);
            (this._sampler = s.sampler),
              (this._generalLimits = s.generalLimits),
              (this._spanLimits = s.spanLimits),
              (this._idGenerator = e.idGenerator || new Jr()),
              (this.resource = n.resource),
              (this.instrumentationLibrary = t);
          }
          return (
            (t.prototype.startSpan = function (t, e, n) {
              var r, o, i;
              void 0 === e && (e = {}),
                void 0 === n && (n = T.active()),
                e.root && (n = ct.deleteSpan(n));
              var a = ct.getSpan(n);
              if (Kn(n))
                return (
                  v.debug("Instrumentation suppressed, returning Noop Span"),
                  ct.wrapSpanContext(H)
                );
              var s,
                u,
                c,
                l = null == a ? void 0 : a.spanContext(),
                p = this._idGenerator.generateSpanId();
              l && ct.isSpanContextValid(l)
                ? ((s = l.traceId), (u = l.traceState), (c = l.spanId))
                : (s = this._idGenerator.generateTraceId());
              var f = null !== (r = e.kind) && void 0 !== r ? r : be.INTERNAL,
                d = (null !== (o = e.links) && void 0 !== o ? o : []).map(
                  function (t) {
                    return { context: t.context, attributes: Br(t.attributes) };
                  }
                ),
                h = Br(e.attributes),
                _ = this._sampler.shouldSample(n, s, t, f, h, d);
              u = null !== (i = _.traceState) && void 0 !== i ? i : u;
              var m = {
                traceId: s,
                spanId: p,
                traceFlags:
                  _.decision === Dr.RECORD_AND_SAMPLED ? M.SAMPLED : M.NONE,
                traceState: u,
              };
              if (_.decision === Dr.NOT_RECORD)
                return (
                  v.debug(
                    "Recording is off, propagating context in a non-recording span"
                  ),
                  ct.wrapSpanContext(m)
                );
              var g = Br(Object.assign(h, _.attributes));
              return new $r(this, n, t, m, f, c, d, e.startTime, void 0, g);
            }),
            (t.prototype.startActiveSpan = function (t, e, n, r) {
              var o, i, a;
              if (!(arguments.length < 2)) {
                2 === arguments.length
                  ? (a = e)
                  : 3 === arguments.length
                  ? ((o = e), (a = n))
                  : ((o = e), (i = n), (a = r));
                var s = null != i ? i : T.active(),
                  u = this.startSpan(t, o, s),
                  c = ct.setSpan(s, u);
                return T.with(c, a, void 0, u);
              }
            }),
            (t.prototype.getGeneralLimits = function () {
              return this._generalLimits;
            }),
            (t.prototype.getSpanLimits = function () {
              return this._spanLimits;
            }),
            (t.prototype.getActiveSpanProcessor = function () {
              return this._tracerProvider.getActiveSpanProcessor();
            }),
            t
          );
        })(),
        oo = function (t) {
          var e = "function" == typeof Symbol && Symbol.iterator,
            n = e && t[e],
            r = 0;
          if (n) return n.call(t);
          if (t && "number" == typeof t.length)
            return {
              next: function () {
                return (
                  t && r >= t.length && (t = void 0),
                  { value: t && t[r++], done: !t }
                );
              },
            };
          throw new TypeError(
            e ? "Object is not iterable." : "Symbol.iterator is not defined."
          );
        },
        io = (function () {
          function t(t) {
            this._spanProcessors = t;
          }
          return (
            (t.prototype.forceFlush = function () {
              var t,
                e,
                n = [];
              try {
                for (
                  var r = oo(this._spanProcessors), o = r.next();
                  !o.done;
                  o = r.next()
                ) {
                  var i = o.value;
                  n.push(i.forceFlush());
                }
              } catch (e) {
                t = { error: e };
              } finally {
                try {
                  o && !o.done && (e = r.return) && e.call(r);
                } finally {
                  if (t) throw t.error;
                }
              }
              return new Promise(function (t) {
                Promise.all(n)
                  .then(function () {
                    t();
                  })
                  .catch(function (e) {
                    Wn(e || new Error("MultiSpanProcessor: forceFlush failed")),
                      t();
                  });
              });
            }),
            (t.prototype.onStart = function (t, e) {
              var n, r;
              try {
                for (
                  var o = oo(this._spanProcessors), i = o.next();
                  !i.done;
                  i = o.next()
                )
                  i.value.onStart(t, e);
              } catch (t) {
                n = { error: t };
              } finally {
                try {
                  i && !i.done && (r = o.return) && r.call(o);
                } finally {
                  if (n) throw n.error;
                }
              }
            }),
            (t.prototype.onEnd = function (t) {
              var e, n;
              try {
                for (
                  var r = oo(this._spanProcessors), o = r.next();
                  !o.done;
                  o = r.next()
                )
                  o.value.onEnd(t);
              } catch (t) {
                e = { error: t };
              } finally {
                try {
                  o && !o.done && (n = r.return) && n.call(r);
                } finally {
                  if (e) throw e.error;
                }
              }
            }),
            (t.prototype.shutdown = function () {
              var t,
                e,
                n = [];
              try {
                for (
                  var r = oo(this._spanProcessors), o = r.next();
                  !o.done;
                  o = r.next()
                ) {
                  var i = o.value;
                  n.push(i.shutdown());
                }
              } catch (e) {
                t = { error: e };
              } finally {
                try {
                  o && !o.done && (e = r.return) && e.call(r);
                } finally {
                  if (t) throw t.error;
                }
              }
              return new Promise(function (t, e) {
                Promise.all(n).then(function () {
                  t();
                }, e);
              });
            }),
            t
          );
        })(),
        ao = (function () {
          function t() {}
          return (
            (t.prototype.onStart = function (t, e) {}),
            (t.prototype.onEnd = function (t) {}),
            (t.prototype.shutdown = function () {
              return Promise.resolve();
            }),
            (t.prototype.forceFlush = function () {
              return Promise.resolve();
            }),
            t
          );
        })();
      !(function (t) {
        (t[(t.resolved = 0)] = "resolved"),
          (t[(t.timeout = 1)] = "timeout"),
          (t[(t.error = 2)] = "error"),
          (t[(t.unresolved = 3)] = "unresolved");
      })(no || (no = {}));
      var so = (function () {
          function t(t) {
            var e;
            void 0 === t && (t = {}),
              (this._registeredSpanProcessors = []),
              (this._tracers = new Map());
            var n = (function () {
              for (var t = [], e = 0; e < arguments.length; e++)
                t[e] = arguments[e];
              for (var n = t.shift(), r = new WeakMap(); t.length > 0; )
                n = mr(n, t.shift(), 0, r);
              return n;
            })(
              {},
              Zr(),
              (function (t) {
                var e,
                  n,
                  r,
                  o,
                  i,
                  a,
                  s,
                  u,
                  c,
                  l,
                  p,
                  f,
                  d = Object.assign({}, t.spanLimits),
                  h = Vn(Ze);
                return (
                  (d.attributeCountLimit =
                    null !==
                      (a =
                        null !==
                          (i =
                            null !==
                              (o =
                                null !==
                                  (n =
                                    null === (e = t.spanLimits) || void 0 === e
                                      ? void 0
                                      : e.attributeCountLimit) && void 0 !== n
                                  ? n
                                  : null === (r = t.generalLimits) ||
                                    void 0 === r
                                  ? void 0
                                  : r.attributeCountLimit) && void 0 !== o
                              ? o
                              : h.OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT) &&
                        void 0 !== i
                          ? i
                          : h.OTEL_ATTRIBUTE_COUNT_LIMIT) && void 0 !== a
                      ? a
                      : Mn),
                  (d.attributeValueLengthLimit =
                    null !==
                      (f =
                        null !==
                          (p =
                            null !==
                              (l =
                                null !==
                                  (u =
                                    null === (s = t.spanLimits) || void 0 === s
                                      ? void 0
                                      : s.attributeValueLengthLimit) &&
                                void 0 !== u
                                  ? u
                                  : null === (c = t.generalLimits) ||
                                    void 0 === c
                                  ? void 0
                                  : c.attributeValueLengthLimit) && void 0 !== l
                              ? l
                              : h.OTEL_SPAN_ATTRIBUTE_VALUE_LENGTH_LIMIT) &&
                        void 0 !== p
                          ? p
                          : h.OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT) && void 0 !== f
                      ? f
                      : Dn),
                  Object.assign({}, t, { spanLimits: d })
                );
              })(t)
            );
            (this.resource =
              null !== (e = n.resource) && void 0 !== e ? e : An.empty()),
              (this.resource = An.default().merge(this.resource)),
              (this._config = Object.assign({}, n, {
                resource: this.resource,
              }));
            var r = this._buildExporterFromEnv();
            if (void 0 !== r) {
              var o = new Jn(r);
              this.activeSpanProcessor = o;
            } else this.activeSpanProcessor = new ao();
          }
          return (
            (t.prototype.getTracer = function (t, e, n) {
              var r =
                t +
                "@" +
                (e || "") +
                ":" +
                ((null == n ? void 0 : n.schemaUrl) || "");
              return (
                this._tracers.has(r) ||
                  this._tracers.set(
                    r,
                    new ro(
                      {
                        name: t,
                        version: e,
                        schemaUrl: null == n ? void 0 : n.schemaUrl,
                      },
                      this._config,
                      this
                    )
                  ),
                this._tracers.get(r)
              );
            }),
            (t.prototype.addSpanProcessor = function (t) {
              0 === this._registeredSpanProcessors.length &&
                this.activeSpanProcessor.shutdown().catch(function (t) {
                  return v.error(
                    "Error while trying to shutdown current span processor",
                    t
                  );
                }),
                this._registeredSpanProcessors.push(t),
                (this.activeSpanProcessor = new io(
                  this._registeredSpanProcessors
                ));
            }),
            (t.prototype.getActiveSpanProcessor = function () {
              return this.activeSpanProcessor;
            }),
            (t.prototype.register = function (t) {
              void 0 === t && (t = {}),
                ct.setGlobalTracerProvider(this),
                void 0 === t.propagator &&
                  (t.propagator = this._buildPropagatorFromEnv()),
                t.contextManager && T.setGlobalContextManager(t.contextManager),
                t.propagator && j.setGlobalPropagator(t.propagator);
            }),
            (t.prototype.forceFlush = function () {
              var t = this._config.forceFlushTimeoutMillis,
                e = this._registeredSpanProcessors.map(function (e) {
                  return new Promise(function (n) {
                    var r,
                      o = setTimeout(function () {
                        n(
                          new Error(
                            "Span processor did not completed within timeout period of " +
                              t +
                              " ms"
                          )
                        ),
                          (r = no.timeout);
                      }, t);
                    e.forceFlush()
                      .then(function () {
                        clearTimeout(o),
                          r !== no.timeout && ((r = no.resolved), n(r));
                      })
                      .catch(function (t) {
                        clearTimeout(o), (r = no.error), n(t);
                      });
                  });
                });
              return new Promise(function (t, n) {
                Promise.all(e)
                  .then(function (e) {
                    var r = e.filter(function (t) {
                      return t !== no.resolved;
                    });
                    r.length > 0 ? n(r) : t();
                  })
                  .catch(function (t) {
                    return n([t]);
                  });
              });
            }),
            (t.prototype.shutdown = function () {
              return this.activeSpanProcessor.shutdown();
            }),
            (t.prototype._getPropagator = function (t) {
              var e;
              return null ===
                (e = this.constructor._registeredPropagators.get(t)) ||
                void 0 === e
                ? void 0
                : e();
            }),
            (t.prototype._getSpanExporter = function (t) {
              var e;
              return null ===
                (e = this.constructor._registeredExporters.get(t)) ||
                void 0 === e
                ? void 0
                : e();
            }),
            (t.prototype._buildPropagatorFromEnv = function () {
              var t = this,
                e = Array.from(new Set(Gn().OTEL_PROPAGATORS)),
                n = e
                  .map(function (e) {
                    var n = t._getPropagator(e);
                    return (
                      n ||
                        v.warn(
                          'Propagator "' +
                            e +
                            '" requested through environment variable is unavailable.'
                        ),
                      n
                    );
                  })
                  .reduce(function (t, e) {
                    return e && t.push(e), t;
                  }, []);
              return 0 === n.length
                ? void 0
                : 1 === e.length
                ? n[0]
                : new wr({ propagators: n });
            }),
            (t.prototype._buildExporterFromEnv = function () {
              var t = Gn().OTEL_TRACES_EXPORTER;
              if ("none" !== t && "" !== t) {
                var e = this._getSpanExporter(t);
                return (
                  e ||
                    v.error(
                      'Exporter "' +
                        t +
                        '" requested through environment variable is unavailable.'
                    ),
                  e
                );
              }
            }),
            (t._registeredPropagators = new Map([
              [
                "tracecontext",
                function () {
                  return new xr();
                },
              ],
              [
                "baggage",
                function () {
                  return new Mr();
                },
              ],
            ])),
            (t._registeredExporters = new Map()),
            t
          );
        })(),
        uo = (function () {
          function t() {
            (this._enabled = !1), (this._currentContext = m);
          }
          return (
            (t.prototype._bindFunction = function (t, e) {
              void 0 === t && (t = m);
              var n = this,
                r = function () {
                  for (var r = this, o = [], i = 0; i < arguments.length; i++)
                    o[i] = arguments[i];
                  return n.with(t, function () {
                    return e.apply(r, o);
                  });
                };
              return (
                Object.defineProperty(r, "length", {
                  enumerable: !1,
                  configurable: !0,
                  writable: !1,
                  value: e.length,
                }),
                r
              );
            }),
            (t.prototype.active = function () {
              return this._currentContext;
            }),
            (t.prototype.bind = function (t, e) {
              return (
                void 0 === t && (t = this.active()),
                "function" == typeof e ? this._bindFunction(t, e) : e
              );
            }),
            (t.prototype.disable = function () {
              return (this._currentContext = m), (this._enabled = !1), this;
            }),
            (t.prototype.enable = function () {
              return (
                this._enabled ||
                  ((this._enabled = !0), (this._currentContext = m)),
                this
              );
            }),
            (t.prototype.with = function (t, e, n) {
              for (var r = [], o = 3; o < arguments.length; o++)
                r[o - 3] = arguments[o];
              var i = this._currentContext;
              this._currentContext = t || m;
              try {
                return e.call.apply(
                  e,
                  (function (t, e, n) {
                    if (n || 2 === arguments.length)
                      for (var r, o = 0, i = e.length; o < i; o++)
                        (!r && o in e) ||
                          (r || (r = Array.prototype.slice.call(e, 0, o)),
                          (r[o] = e[o]));
                    return t.concat(r || Array.prototype.slice.call(e));
                  })(
                    [n],
                    (function (t, e) {
                      var n = "function" == typeof Symbol && t[Symbol.iterator];
                      if (!n) return t;
                      var r,
                        o,
                        i = n.call(t),
                        a = [];
                      try {
                        for (
                          ;
                          (void 0 === e || e-- > 0) && !(r = i.next()).done;

                        )
                          a.push(r.value);
                      } catch (t) {
                        o = { error: t };
                      } finally {
                        try {
                          r && !r.done && (n = i.return) && n.call(i);
                        } finally {
                          if (o) throw o.error;
                        }
                      }
                      return a;
                    })(r),
                    !1
                  )
                );
              } finally {
                this._currentContext = i;
              }
            }),
            t
          );
        })(),
        co = (function () {
          var t = function (e, n) {
            return (
              (t =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (t, e) {
                    t.__proto__ = e;
                  }) ||
                function (t, e) {
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                }),
              t(e, n)
            );
          };
          return function (e, n) {
            if ("function" != typeof n && null !== n)
              throw new TypeError(
                "Class extends value " +
                  String(n) +
                  " is not a constructor or null"
              );
            function r() {
              this.constructor = e;
            }
            t(e, n),
              (e.prototype =
                null === n
                  ? Object.create(n)
                  : ((r.prototype = n.prototype), new r()));
          };
        })(),
        lo = (function (t) {
          function e(e) {
            void 0 === e && (e = {});
            var n = t.call(this, e) || this;
            if (e.contextManager)
              throw "contextManager should be defined in register method not in constructor";
            if (e.propagator)
              throw "propagator should be defined in register method not in constructor";
            return n;
          }
          return (
            co(e, t),
            (e.prototype.register = function (e) {
              void 0 === e && (e = {}),
                void 0 === e.contextManager && (e.contextManager = new uo()),
                e.contextManager && e.contextManager.enable(),
                t.prototype.register.call(this, e);
            }),
            e
          );
        })(so),
        po = "browser.platform",
        fo = "browser.user_agent",
        ho = (function () {
          function t() {}
          return (
            (t.prototype.detect = function (t) {
              return (function (t, e, n, r) {
                return new (n || (n = Promise))(function (o, i) {
                  function a(t) {
                    try {
                      u(r.next(t));
                    } catch (t) {
                      i(t);
                    }
                  }
                  function s(t) {
                    try {
                      u(r.throw(t));
                    } catch (t) {
                      i(t);
                    }
                  }
                  function u(t) {
                    var e;
                    t.done
                      ? o(t.value)
                      : ((e = t.value),
                        e instanceof n
                          ? e
                          : new n(function (t) {
                              t(e);
                            })).then(a, s);
                  }
                  u((r = r.apply(t, e || [])).next());
                });
              })(this, void 0, void 0, function () {
                var e;
                return (function (t, e) {
                  var n,
                    r,
                    o,
                    i,
                    a = {
                      label: 0,
                      sent: function () {
                        if (1 & o[0]) throw o[1];
                        return o[1];
                      },
                      trys: [],
                      ops: [],
                    };
                  return (
                    (i = { next: s(0), throw: s(1), return: s(2) }),
                    "function" == typeof Symbol &&
                      (i[Symbol.iterator] = function () {
                        return this;
                      }),
                    i
                  );
                  function s(i) {
                    return function (s) {
                      return (function (i) {
                        if (n)
                          throw new TypeError(
                            "Generator is already executing."
                          );
                        for (; a; )
                          try {
                            if (
                              ((n = 1),
                              r &&
                                (o =
                                  2 & i[0]
                                    ? r.return
                                    : i[0]
                                    ? r.throw ||
                                      ((o = r.return) && o.call(r), 0)
                                    : r.next) &&
                                !(o = o.call(r, i[1])).done)
                            )
                              return o;
                            switch (
                              ((r = 0), o && (i = [2 & i[0], o.value]), i[0])
                            ) {
                              case 0:
                              case 1:
                                o = i;
                                break;
                              case 4:
                                return a.label++, { value: i[1], done: !1 };
                              case 5:
                                a.label++, (r = i[1]), (i = [0]);
                                continue;
                              case 7:
                                (i = a.ops.pop()), a.trys.pop();
                                continue;
                              default:
                                if (
                                  !(
                                    (o =
                                      (o = a.trys).length > 0 &&
                                      o[o.length - 1]) ||
                                    (6 !== i[0] && 2 !== i[0])
                                  )
                                ) {
                                  a = 0;
                                  continue;
                                }
                                if (
                                  3 === i[0] &&
                                  (!o || (i[1] > o[0] && i[1] < o[3]))
                                ) {
                                  a.label = i[1];
                                  break;
                                }
                                if (6 === i[0] && a.label < o[1]) {
                                  (a.label = o[1]), (o = i);
                                  break;
                                }
                                if (o && a.label < o[2]) {
                                  (a.label = o[2]), a.ops.push(i);
                                  break;
                                }
                                o[2] && a.ops.pop(), a.trys.pop();
                                continue;
                            }
                            i = e.call(t, a);
                          } catch (t) {
                            (i = [6, t]), (r = 0);
                          } finally {
                            n = o = 0;
                          }
                        if (5 & i[0]) throw i[1];
                        return { value: i[0] ? i[1] : void 0, done: !0 };
                      })([i, s]);
                    };
                  }
                })(this, function (n) {
                  return "undefined" != typeof navigator
                    ? ((r = {}),
                      (o = navigator.userAgentData)
                        ? ((r[po] = o.platform),
                          (r["browser.brands"] = o.brands.map(function (t) {
                            return t.brand + " " + t.version;
                          })),
                          (r["browser.mobile"] = o.mobile))
                        : (r[fo] = navigator.userAgent),
                      (r["browser.language"] = navigator.language),
                      (e = r),
                      [2, this._getResourceAttributes(e, t)])
                    : [2, An.empty()];
                  var r, o;
                });
              });
            }),
            (t.prototype._getResourceAttributes = function (t, e) {
              return t[fo] || t[po]
                ? new An(t)
                : (v.debug(
                    "BrowserDetector failed: Unable to find required browser resources. "
                  ),
                  An.empty());
            }),
            t
          );
        })(),
        vo = new ho(),
        _o = n(232),
        mo = n.n(_o),
        go = [
          { n: "error", c: "error" },
          { n: "warn", c: "warn" },
          { n: "info", c: "info" },
          { n: "debug", c: "debug" },
          { n: "verbose", c: "trace" },
        ],
        yo = function () {
          function t(t) {
            return function () {
              for (var e = [], n = 0; n < arguments.length; n++)
                e[n] = arguments[n];
              if (console) {
                var r = console[t];
                if (
                  ("function" != typeof r && (r = console.log),
                  "function" == typeof r)
                )
                  return r.apply(console, e);
              }
            };
          }
          for (var e = 0; e < go.length; e++) this[go[e].n] = t(go[e].c);
        },
        bo = (function () {
          function t(t) {
            void 0 === t && (t = {}),
              (this._sendingPromises = []),
              (this.shutdown = this.shutdown.bind(this)),
              (this._shutdownOnce = new zn(this._shutdown, this)),
              (this._concurrencyLimit =
                "number" == typeof t.concurrencyLimit
                  ? t.concurrencyLimit
                  : 30);
          }
          return (
            (t.prototype.export = function (t, e) {
              this._shutdownOnce.isCalled
                ? e({
                    code: Xn.FAILED,
                    error: new Error("Exporter has been shutdown"),
                  })
                : this._sendingPromises.length >= this._concurrencyLimit
                ? e({
                    code: Xn.FAILED,
                    error: new Error("Concurrent export limit reached"),
                  })
                : this._export(t)
                    .then(function () {
                      e({ code: Xn.SUCCESS });
                    })
                    .catch(function (t) {
                      e({ code: Xn.FAILED, error: t });
                    });
            }),
            (t.prototype._export = function (t) {
              var e = this;
              return new Promise(function (n, r) {
                try {
                  v.debug("items to be sent", t), e.send(t, n, r);
                } catch (t) {
                  r(t);
                }
              });
            }),
            (t.prototype.shutdown = function () {
              return this._shutdownOnce.call();
            }),
            (t.prototype.forceFlush = function () {
              return Promise.all(this._sendingPromises).then(function () {});
            }),
            (t.prototype._shutdown = function () {
              return (
                v.debug("shutdown started"),
                this.onShutdown(),
                this.forceFlush()
              );
            }),
            t
          );
        })(),
        Eo = (function () {
          var t = function (e, n) {
            return (
              (t =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (t, e) {
                    t.__proto__ = e;
                  }) ||
                function (t, e) {
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                }),
              t(e, n)
            );
          };
          return function (e, n) {
            if ("function" != typeof n && null !== n)
              throw new TypeError(
                "Class extends value " +
                  String(n) +
                  " is not a constructor or null"
              );
            function r() {
              this.constructor = e;
            }
            t(e, n),
              (e.prototype =
                null === n
                  ? Object.create(n)
                  : ((r.prototype = n.prototype), new r()));
          };
        })(),
        To = (function (t) {
          function e(e, n, r) {
            var o = t.call(this, e) || this;
            return (
              (o.name = "OTLPExporterError"), (o.data = r), (o.code = n), o
            );
          }
          return Eo(e, t), e;
        })(Error);
      function wo(t) {
        if (null != t) {
          var e = Number.parseInt(t, 10);
          if (Number.isInteger(e)) return e > 0 ? 1e3 * e : -1;
          var n = new Date(t).getTime() - Date.now();
          return n >= 0 ? n : 0;
        }
      }
      var So = (function () {
          function t(t) {
            this._parameters = t;
          }
          return (
            (t.prototype.send = function (t, e) {
              var n = this;
              return new Promise(function (r) {
                var o = new XMLHttpRequest();
                (o.timeout = e),
                  o.open("POST", n._parameters.url),
                  Object.entries(n._parameters.headers).forEach(function (t) {
                    var e = (function (t, e) {
                        var n =
                          "function" == typeof Symbol && t[Symbol.iterator];
                        if (!n) return t;
                        var r,
                          o,
                          i = n.call(t),
                          a = [];
                        try {
                          for (
                            ;
                            (void 0 === e || e-- > 0) && !(r = i.next()).done;

                          )
                            a.push(r.value);
                        } catch (t) {
                          o = { error: t };
                        } finally {
                          try {
                            r && !r.done && (n = i.return) && n.call(i);
                          } finally {
                            if (o) throw o.error;
                          }
                        }
                        return a;
                      })(t, 2),
                      n = e[0],
                      r = e[1];
                    o.setRequestHeader(n, r);
                  }),
                  (o.ontimeout = function (t) {
                    r({
                      status: "failure",
                      error: new Error("XHR request timed out"),
                    });
                  }),
                  (o.onreadystatechange = function () {
                    var t;
                    o.status >= 200 && o.status <= 299
                      ? (v.debug("XHR success"), r({ status: "success" }))
                      : o.status &&
                        ((t = o.status), [429, 502, 503, 504].includes(t))
                      ? r({
                          status: "retryable",
                          retryInMillis: wo(o.getResponseHeader("Retry-After")),
                        })
                      : 0 !== o.status &&
                        r({
                          status: "failure",
                          error: new Error(
                            "XHR request failed with non-retryable status"
                          ),
                        });
                  }),
                  (o.onabort = function () {
                    r({
                      status: "failure",
                      error: new Error("XHR request aborted"),
                    });
                  }),
                  (o.onerror = function () {
                    r({
                      status: "failure",
                      error: new Error("XHR request errored"),
                    });
                  }),
                  o.send(
                    new Blob([t], {
                      type: n._parameters.headers["Content-Type"],
                    })
                  );
              });
            }),
            (t.prototype.shutdown = function () {}),
            t
          );
        })(),
        Oo = (function () {
          function t(t) {
            this._params = t;
          }
          return (
            (t.prototype.send = function (t) {
              var e = this;
              return new Promise(function (n) {
                navigator.sendBeacon(
                  e._params.url,
                  new Blob([t], { type: e._params.blobType })
                )
                  ? (v.debug("SendBeacon success"), n({ status: "success" }))
                  : n({
                      status: "failure",
                      error: new Error("SendBeacon failed"),
                    });
              });
            }),
            (t.prototype.shutdown = function () {}),
            t
          );
        })(),
        Ao = (function () {
          function t(t) {
            this._transport = t;
          }
          return (
            (t.prototype.retry = function (t, e, n) {
              var r = this;
              return new Promise(function (o, i) {
                setTimeout(function () {
                  r._transport.send(t, e).then(o, i);
                }, n);
              });
            }),
            (t.prototype.send = function (t, e) {
              var n;
              return (function (t, e, n, r) {
                return new (n || (n = Promise))(function (o, i) {
                  function a(t) {
                    try {
                      u(r.next(t));
                    } catch (t) {
                      i(t);
                    }
                  }
                  function s(t) {
                    try {
                      u(r.throw(t));
                    } catch (t) {
                      i(t);
                    }
                  }
                  function u(t) {
                    var e;
                    t.done
                      ? o(t.value)
                      : ((e = t.value),
                        e instanceof n
                          ? e
                          : new n(function (t) {
                              t(e);
                            })).then(a, s);
                  }
                  u((r = r.apply(t, e || [])).next());
                });
              })(this, void 0, void 0, function () {
                var r, o, i, a, s, u, c;
                return (function (t, e) {
                  var n,
                    r,
                    o,
                    i,
                    a = {
                      label: 0,
                      sent: function () {
                        if (1 & o[0]) throw o[1];
                        return o[1];
                      },
                      trys: [],
                      ops: [],
                    };
                  return (
                    (i = { next: s(0), throw: s(1), return: s(2) }),
                    "function" == typeof Symbol &&
                      (i[Symbol.iterator] = function () {
                        return this;
                      }),
                    i
                  );
                  function s(i) {
                    return function (s) {
                      return (function (i) {
                        if (n)
                          throw new TypeError(
                            "Generator is already executing."
                          );
                        for (; a; )
                          try {
                            if (
                              ((n = 1),
                              r &&
                                (o =
                                  2 & i[0]
                                    ? r.return
                                    : i[0]
                                    ? r.throw ||
                                      ((o = r.return) && o.call(r), 0)
                                    : r.next) &&
                                !(o = o.call(r, i[1])).done)
                            )
                              return o;
                            switch (
                              ((r = 0), o && (i = [2 & i[0], o.value]), i[0])
                            ) {
                              case 0:
                              case 1:
                                o = i;
                                break;
                              case 4:
                                return a.label++, { value: i[1], done: !1 };
                              case 5:
                                a.label++, (r = i[1]), (i = [0]);
                                continue;
                              case 7:
                                (i = a.ops.pop()), a.trys.pop();
                                continue;
                              default:
                                if (
                                  !(
                                    (o =
                                      (o = a.trys).length > 0 &&
                                      o[o.length - 1]) ||
                                    (6 !== i[0] && 2 !== i[0])
                                  )
                                ) {
                                  a = 0;
                                  continue;
                                }
                                if (
                                  3 === i[0] &&
                                  (!o || (i[1] > o[0] && i[1] < o[3]))
                                ) {
                                  a.label = i[1];
                                  break;
                                }
                                if (6 === i[0] && a.label < o[1]) {
                                  (a.label = o[1]), (o = i);
                                  break;
                                }
                                if (o && a.label < o[2]) {
                                  (a.label = o[2]), a.ops.push(i);
                                  break;
                                }
                                o[2] && a.ops.pop(), a.trys.pop();
                                continue;
                            }
                            i = e.call(t, a);
                          } catch (t) {
                            (i = [6, t]), (r = 0);
                          } finally {
                            n = o = 0;
                          }
                        if (5 & i[0]) throw i[1];
                        return { value: i[0] ? i[1] : void 0, done: !0 };
                      })([i, s]);
                    };
                  }
                })(this, function (l) {
                  switch (l.label) {
                    case 0:
                      return (
                        (r = Date.now() + e), [4, this._transport.send(t, e)]
                      );
                    case 1:
                      (o = l.sent()), (i = 5), (a = 1e3), (l.label = 2);
                    case 2:
                      return "retryable" === o.status && i > 0
                        ? (i--,
                          (s = Math.max(
                            Math.min(a, 5e3) + (0.4 * Math.random() - 0.2),
                            0
                          )),
                          (a *= 1.5),
                          (u =
                            null !== (n = o.retryInMillis) && void 0 !== n
                              ? n
                              : s),
                          (c = r - Date.now()),
                          u > c ? [2, o] : [4, this.retry(t, c, u)])
                        : [3, 4];
                    case 3:
                      return (o = l.sent()), [3, 2];
                    case 4:
                      return [2, o];
                  }
                });
              });
            }),
            (t.prototype.shutdown = function () {
              return this._transport.shutdown();
            }),
            t
          );
        })();
      function Lo(t) {
        if (!Number.isNaN(t) && Number.isFinite(t) && t > 0) return t;
        throw new Error(
          "Configuration: timeoutMillis is invalid, expected number greater than 0 (actual: '" +
            t +
            "')"
        );
      }
      var Ro = function (t, e) {
        var n = "function" == typeof Symbol && t[Symbol.iterator];
        if (!n) return t;
        var r,
          o,
          i = n.call(t),
          a = [];
        try {
          for (; (void 0 === e || e-- > 0) && !(r = i.next()).done; )
            a.push(r.value);
        } catch (t) {
          o = { error: t };
        } finally {
          try {
            r && !r.done && (n = i.return) && n.call(i);
          } finally {
            if (o) throw o.error;
          }
        }
        return a;
      };
      function Po(t) {
        void 0 === t && (t = {});
        var e = {};
        return (
          Object.entries(t).forEach(function (t) {
            var n = Ro(t, 2),
              r = n[0],
              o = n[1];
            void 0 !== o
              ? (e[r] = String(o))
              : v.warn(
                  'Header "' +
                    r +
                    '" has invalid value (' +
                    o +
                    ") and will be ignored"
                );
          }),
          e
        );
      }
      var Co = function () {
        return (
          (Co =
            Object.assign ||
            function (t) {
              for (var e, n = 1, r = arguments.length; n < r; n++)
                for (var o in (e = arguments[n]))
                  Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
              return t;
            }),
          Co.apply(this, arguments)
        );
      };
      function No(t) {
        if (null != t)
          try {
            return new URL(t), t;
          } catch (e) {
            throw new Error(
              "Configuration: Could not parse user-provided export URL: '" +
                t +
                "'"
            );
          }
      }
      var xo = (function () {
          var t = function (e, n) {
            return (
              (t =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (t, e) {
                    t.__proto__ = e;
                  }) ||
                function (t, e) {
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                }),
              t(e, n)
            );
          };
          return function (e, n) {
            if ("function" != typeof n && null !== n)
              throw new TypeError(
                "Class extends value " +
                  String(n) +
                  " is not a constructor or null"
              );
            function r() {
              this.constructor = e;
            }
            t(e, n),
              (e.prototype =
                null === n
                  ? Object.create(n)
                  : ((r.prototype = n.prototype), new r()));
          };
        })(),
        Io = (function (t) {
          function e(e, n, r, o) {
            void 0 === e && (e = {});
            var i = t.call(this, e) || this;
            i._serializer = n;
            var a,
              s,
              u = !!e.headers || "function" != typeof navigator.sendBeacon,
              c = (function (t, e, n) {
                var r, o, i, a, s, u, c;
                return Co(
                  Co(
                    {},
                    (function (t, e, n) {
                      var r, o, i, a, s, u;
                      return {
                        timeoutMillis: Lo(
                          null !==
                            (o =
                              null !== (r = t.timeoutMillis) && void 0 !== r
                                ? r
                                : e.timeoutMillis) && void 0 !== o
                            ? o
                            : n.timeoutMillis
                        ),
                        concurrencyLimit:
                          null !==
                            (a =
                              null !== (i = t.concurrencyLimit) && void 0 !== i
                                ? i
                                : e.concurrencyLimit) && void 0 !== a
                            ? a
                            : n.concurrencyLimit,
                        compression:
                          null !==
                            (u =
                              null !== (s = t.compression) && void 0 !== s
                                ? s
                                : e.compression) && void 0 !== u
                            ? u
                            : n.compression,
                      };
                    })(t, e, n)
                  ),
                  {
                    headers:
                      ((i = Po(t.headers)),
                      (a = e.headers),
                      (s = n.headers),
                      (u = Co({}, s)),
                      (c = {}),
                      null != a && Object.assign(c, a),
                      null != i && Object.assign(c, i),
                      Object.assign(c, u)),
                    url:
                      null !==
                        (o =
                          null !== (r = No(t.url)) && void 0 !== r
                            ? r
                            : e.url) && void 0 !== o
                        ? o
                        : n.url,
                  }
                );
              })(
                {
                  url: e.url,
                  timeoutMillis: e.timeoutMillis,
                  headers: e.headers,
                  concurrencyLimit: e.concurrencyLimit,
                },
                {},
                (function (t, e) {
                  return Co(
                    Co(
                      {},
                      {
                        timeoutMillis: 1e4,
                        concurrencyLimit: 30,
                        compression: "none",
                      }
                    ),
                    { headers: t, url: "http://localhost:4318/" + e }
                  );
                })(r, o)
              );
            return (
              (i._timeoutMillis = c.timeoutMillis),
              (i._concurrencyLimit = c.concurrencyLimit),
              (i._transport = u
                ? ((a = {
                    transport:
                      ((s = { headers: c.headers, url: c.url }), new So(s)),
                  }),
                  new Ao(a.transport))
                : (function (t) {
                    return new Oo(t);
                  })({ url: c.url, blobType: c.headers["Content-Type"] })),
              i
            );
          }
          return (
            xo(e, t),
            (e.prototype.onShutdown = function () {}),
            (e.prototype.send = function (t, e, n) {
              var r = this;
              if (this._shutdownOnce.isCalled)
                v.debug("Shutdown already started. Cannot send objects");
              else {
                var o = this._serializer.serializeRequest(t);
                if (null != o) {
                  var i = this._transport
                    .send(o, this._timeoutMillis)
                    .then(function (t) {
                      "success" === t.status
                        ? e()
                        : "failure" === t.status && t.error
                        ? n(t.error)
                        : "retryable" === t.status
                        ? n(new To("Export failed with retryable status"))
                        : n(new To("Export failed with unknown error"));
                    }, n);
                  this._sendingPromises.push(i);
                  var a = function () {
                    var t = r._sendingPromises.indexOf(i);
                    r._sendingPromises.splice(t, 1);
                  };
                  i.then(a, a);
                } else n(new Error("Could not serialize message"));
              }
            }),
            e
          );
        })(bo),
        Do = function (t, e) {
          var n = "function" == typeof Symbol && t[Symbol.iterator];
          if (!n) return t;
          var r,
            o,
            i = n.call(t),
            a = [];
          try {
            for (; (void 0 === e || e-- > 0) && !(r = i.next()).done; )
              a.push(r.value);
          } catch (t) {
            o = { error: t };
          } finally {
            try {
              r && !r.done && (n = i.return) && n.call(i);
            } finally {
              if (o) throw o.error;
            }
          }
          return a;
        };
      function Mo(t) {
        return Object.keys(t).map(function (e) {
          return ko(e, t[e]);
        });
      }
      function ko(t, e) {
        return { key: t, value: Uo(e) };
      }
      function Uo(t) {
        var e = typeof t;
        return "string" === e
          ? { stringValue: t }
          : "number" === e
          ? Number.isInteger(t)
            ? { intValue: t }
            : { doubleValue: t }
          : "boolean" === e
          ? { boolValue: t }
          : t instanceof Uint8Array
          ? { bytesValue: t }
          : Array.isArray(t)
          ? { arrayValue: { values: t.map(Uo) } }
          : "object" === e && null != t
          ? {
              kvlistValue: {
                values: Object.entries(t).map(function (t) {
                  var e = Do(t, 2);
                  return ko(e[0], e[1]);
                }),
              },
            }
          : {};
      }
      function jo(t, e) {
        var n,
          r = t.spanContext(),
          o = t.status;
        return {
          traceId: e.encodeSpanContext(r.traceId),
          spanId: e.encodeSpanContext(r.spanId),
          parentSpanId: e.encodeOptionalSpanContext(t.parentSpanId),
          traceState:
            null === (n = r.traceState) || void 0 === n
              ? void 0
              : n.serialize(),
          name: t.name,
          kind: null == t.kind ? 0 : t.kind + 1,
          startTimeUnixNano: e.encodeHrTime(t.startTime),
          endTimeUnixNano: e.encodeHrTime(t.endTime),
          attributes: Mo(t.attributes),
          droppedAttributesCount: t.droppedAttributesCount,
          events: t.events.map(function (t) {
            return (function (t, e) {
              return {
                attributes: t.attributes ? Mo(t.attributes) : [],
                name: t.name,
                timeUnixNano: e.encodeHrTime(t.time),
                droppedAttributesCount: t.droppedAttributesCount || 0,
              };
            })(t, e);
          }),
          droppedEventsCount: t.droppedEventsCount,
          status: { code: o.code, message: o.message },
          links: t.links.map(function (t) {
            return (function (t, e) {
              var n;
              return {
                attributes: t.attributes ? Mo(t.attributes) : [],
                spanId: e.encodeSpanContext(t.context.spanId),
                traceId: e.encodeSpanContext(t.context.traceId),
                traceState:
                  null === (n = t.context.traceState) || void 0 === n
                    ? void 0
                    : n.serialize(),
                droppedAttributesCount: t.droppedAttributesCount || 0,
              };
            })(t, e);
          }),
          droppedLinksCount: t.droppedLinksCount,
        };
      }
      function Bo(t) {
        return t >= 48 && t <= 57
          ? t - 48
          : t >= 97 && t <= 102
          ? t - 87
          : t - 55;
      }
      function Fo(t) {
        for (
          var e = new Uint8Array(t.length / 2), n = 0, r = 0;
          r < t.length;
          r += 2
        ) {
          var o = Bo(t.charCodeAt(r)),
            i = Bo(t.charCodeAt(r + 1));
          e[n++] = (o << 4) | i;
        }
        return e;
      }
      function Ho(t) {
        var e = BigInt(1e9);
        return BigInt(t[0]) * e + BigInt(t[1]);
      }
      function Vo(t) {
        var e;
        return (
          (e = Ho(t)),
          {
            low: Number(BigInt.asUintN(32, e)),
            high: Number(BigInt.asUintN(32, e >> BigInt(32))),
          }
        );
      }
      var Go =
        "undefined" != typeof BigInt
          ? function (t) {
              return Ho(t).toString();
            }
          : ke;
      function Xo(t) {
        return t;
      }
      function $o(t) {
        if (void 0 !== t) return Fo(t);
      }
      var zo = {
        encodeHrTime: Vo,
        encodeSpanContext: Fo,
        encodeOptionalSpanContext: $o,
      };
      function qo(t) {
        var e, n;
        if (void 0 === t) return zo;
        var r = null === (e = t.useLongBits) || void 0 === e || e,
          o = null !== (n = t.useHex) && void 0 !== n && n;
        return {
          encodeHrTime: r ? Vo : Go,
          encodeSpanContext: o ? Xo : Fo,
          encodeOptionalSpanContext: o ? Xo : $o,
        };
      }
      function Ko(t) {
        return { attributes: Mo(t.attributes), droppedAttributesCount: 0 };
      }
      var Wo,
        Zo,
        Yo,
        Qo = function (t, e) {
          var n = "function" == typeof Symbol && t[Symbol.iterator];
          if (!n) return t;
          var r,
            o,
            i = n.call(t),
            a = [];
          try {
            for (; (void 0 === e || e-- > 0) && !(r = i.next()).done; )
              a.push(r.value);
          } catch (t) {
            o = { error: t };
          } finally {
            try {
              r && !r.done && (n = i.return) && n.call(i);
            } finally {
              if (o) throw o.error;
            }
          }
          return a;
        };
      function Jo(t, e) {
        for (
          var n = (function (t) {
              var e,
                n,
                r = new Map();
              try {
                for (
                  var o = (function (t) {
                      var e = "function" == typeof Symbol && Symbol.iterator,
                        n = e && t[e],
                        r = 0;
                      if (n) return n.call(t);
                      if (t && "number" == typeof t.length)
                        return {
                          next: function () {
                            return (
                              t && r >= t.length && (t = void 0),
                              { value: t && t[r++], done: !t }
                            );
                          },
                        };
                      throw new TypeError(
                        e
                          ? "Object is not iterable."
                          : "Symbol.iterator is not defined."
                      );
                    })(t),
                    i = o.next();
                  !i.done;
                  i = o.next()
                ) {
                  var a = i.value,
                    s = r.get(a.resource);
                  s || ((s = new Map()), r.set(a.resource, s));
                  var u =
                      a.instrumentationLibrary.name +
                      "@" +
                      (a.instrumentationLibrary.version || "") +
                      ":" +
                      (a.instrumentationLibrary.schemaUrl || ""),
                    c = s.get(u);
                  c || ((c = []), s.set(u, c)), c.push(a);
                }
              } catch (t) {
                e = { error: t };
              } finally {
                try {
                  i && !i.done && (n = o.return) && n.call(o);
                } finally {
                  if (e) throw e.error;
                }
              }
              return r;
            })(t),
            r = [],
            o = n.entries(),
            i = o.next();
          !i.done;

        ) {
          for (
            var a = Qo(i.value, 2),
              s = a[0],
              u = [],
              c = a[1].values(),
              l = c.next();
            !l.done;

          ) {
            var p = l.value;
            if (p.length > 0) {
              var f = p.map(function (t) {
                return jo(t, e);
              });
              u.push({
                scope:
                  ((h = p[0].instrumentationLibrary),
                  { name: h.name, version: h.version }),
                spans: f,
                schemaUrl: p[0].instrumentationLibrary.schemaUrl,
              });
            }
            l = c.next();
          }
          var d = { resource: Ko(s), scopeSpans: u, schemaUrl: void 0 };
          r.push(d), (i = o.next());
        }
        var h;
        return r;
      }
      !(function (t) {
        (t[(t.INT = 0)] = "INT"), (t[(t.DOUBLE = 1)] = "DOUBLE");
      })(Wo || (Wo = {})),
        (function (t) {
          (t[(t.HISTOGRAM = 0)] = "HISTOGRAM"),
            (t[(t.EXPONENTIAL_HISTOGRAM = 1)] = "EXPONENTIAL_HISTOGRAM"),
            (t[(t.GAUGE = 2)] = "GAUGE"),
            (t[(t.SUM = 3)] = "SUM");
        })(Zo || (Zo = {})),
        (function (t) {
          (t[(t.DELTA = 0)] = "DELTA"), (t[(t.CUMULATIVE = 1)] = "CUMULATIVE");
        })(Yo || (Yo = {}));
      var ti = {
          serializeRequest: function (t) {
            var e = {
              resourceSpans: Jo(t, qo({ useHex: !0, useLongBits: !1 })),
            };
            return new TextEncoder().encode(JSON.stringify(e));
          },
          deserializeResponse: function (t) {
            var e = new TextDecoder();
            return JSON.parse(e.decode(t));
          },
        },
        ei = (function () {
          var t = function (e, n) {
            return (
              (t =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                  function (t, e) {
                    t.__proto__ = e;
                  }) ||
                function (t, e) {
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                }),
              t(e, n)
            );
          };
          return function (e, n) {
            if ("function" != typeof n && null !== n)
              throw new TypeError(
                "Class extends value " +
                  String(n) +
                  " is not a constructor or null"
              );
            function r() {
              this.constructor = e;
            }
            t(e, n),
              (e.prototype =
                null === n
                  ? Object.create(n)
                  : ((r.prototype = n.prototype), new r()));
          };
        })(),
        ni = (function (t) {
          function e(e) {
            return (
              void 0 === e && (e = {}),
              t.call(
                this,
                e,
                ti,
                { "Content-Type": "application/json" },
                "v1/traces"
              ) || this
            );
          }
          return ei(e, t), e;
        })(Io);
      const ri = Array(32);
      class oi {
        constructor() {
          (this._idGenerator = function () {
            for (let t = 0; t < 32; t++)
              (ri[t] = Math.floor(16 * Math.random()) + 48),
                ri[t] >= 58 && (ri[t] += 39);
            return String.fromCharCode.apply(null, ri.slice(0, 32));
          }),
            (this._sessionId = this._idGenerator());
        }
        onStart(t) {
          t.setAttribute("session.id", this._sessionId);
        }
        onEnd() {}
        forceFlush() {
          return Promise.resolve();
        }
        shutdown() {
          return Promise.resolve();
        }
      }
      class ii {
        constructor(t = {}) {
          var e, n, r, o;
          if (
            ((this._resource =
              null !== (e = t.resource) && void 0 !== e ? e : new An({})),
            (this._resourceDetectors =
              null !== (n = t.resourceDetectors) && void 0 !== n ? n : [vo]),
            (this._serviceName = t.serviceName),
            (this._autoDetectResources =
              null === (r = t.autoDetectResources) || void 0 === r || r),
            t.spanProcessor || t.traceExporter)
          ) {
            const e = {};
            t.sampler && (e.sampler = t.sampler),
              t.spanLimits && (e.spanLimits = t.spanLimits),
              t.idGenerator && (e.idGenerator = t.idGenerator);
            const n =
              null !== (o = t.spanProcessor) && void 0 !== o
                ? o
                : new Jn(t.traceExporter);
            this._tracerProviderConfig = {
              tracerConfig: e,
              spanProcessor: n,
              contextManager: t.contextManager,
              textMapPropagator: t.textMapPropagator,
            };
          }
          let i = [];
          t.instrumentations && (i = t.instrumentations),
            (this._instrumentations = i);
        }
        start() {
          var t, e, n;
          if (this._disabled) return;
          if (
            ((function (t) {
              var e,
                n,
                r = t.tracerProvider || ct.getTracerProvider(),
                o = t.meterProvider || Kt.getMeterProvider(),
                i = t.loggerProvider || oe.getLoggerProvider();
              !(function (t, e, n, r) {
                for (var o = 0, i = t.length; o < i; o++) {
                  var a = t[o];
                  e && a.setTracerProvider(e),
                    n && a.setMeterProvider(n),
                    r && a.setLoggerProvider && a.setLoggerProvider(r),
                    a.getConfig().enabled || a.enable();
                }
              })(
                null !==
                  (n =
                    null === (e = t.instrumentations) || void 0 === e
                      ? void 0
                      : e.flat()) && void 0 !== n
                  ? n
                  : [],
                r,
                o,
                i
              );
            })({ instrumentations: this._instrumentations }),
            this._autoDetectResources)
          ) {
            const t = { detectors: this._resourceDetectors };
            this._resource = this._resource.merge(
              (function (t) {
                var e;
                void 0 === t && (t = {});
                var n = (
                    null !== (e = t.detectors) && void 0 !== e ? e : []
                  ).map(function (e) {
                    try {
                      var n,
                        r = e.detect(t);
                      return (
                        (n =
                          null !== (o = r) &&
                          "object" == typeof o &&
                          "function" == typeof o.then
                            ? new An(
                                {},
                                (function (t, e, n, r) {
                                  return new (n || (n = Promise))(function (
                                    o,
                                    i
                                  ) {
                                    function a(t) {
                                      try {
                                        u(r.next(t));
                                      } catch (t) {
                                        i(t);
                                      }
                                    }
                                    function s(t) {
                                      try {
                                        u(r.throw(t));
                                      } catch (t) {
                                        i(t);
                                      }
                                    }
                                    function u(t) {
                                      var e;
                                      t.done
                                        ? o(t.value)
                                        : ((e = t.value),
                                          e instanceof n
                                            ? e
                                            : new n(function (t) {
                                                t(e);
                                              })).then(a, s);
                                    }
                                    u((r = r.apply(t, e || [])).next());
                                  });
                                })(void 0, void 0, void 0, function () {
                                  var t, e;
                                  return (function (t, e) {
                                    var n,
                                      r,
                                      o,
                                      i,
                                      a = {
                                        label: 0,
                                        sent: function () {
                                          if (1 & o[0]) throw o[1];
                                          return o[1];
                                        },
                                        trys: [],
                                        ops: [],
                                      };
                                    return (
                                      (i = {
                                        next: s(0),
                                        throw: s(1),
                                        return: s(2),
                                      }),
                                      "function" == typeof Symbol &&
                                        (i[Symbol.iterator] = function () {
                                          return this;
                                        }),
                                      i
                                    );
                                    function s(i) {
                                      return function (s) {
                                        return (function (i) {
                                          if (n)
                                            throw new TypeError(
                                              "Generator is already executing."
                                            );
                                          for (; a; )
                                            try {
                                              if (
                                                ((n = 1),
                                                r &&
                                                  (o =
                                                    2 & i[0]
                                                      ? r.return
                                                      : i[0]
                                                      ? r.throw ||
                                                        ((o = r.return) &&
                                                          o.call(r),
                                                        0)
                                                      : r.next) &&
                                                  !(o = o.call(r, i[1])).done)
                                              )
                                                return o;
                                              switch (
                                                ((r = 0),
                                                o && (i = [2 & i[0], o.value]),
                                                i[0])
                                              ) {
                                                case 0:
                                                case 1:
                                                  o = i;
                                                  break;
                                                case 4:
                                                  return (
                                                    a.label++,
                                                    { value: i[1], done: !1 }
                                                  );
                                                case 5:
                                                  a.label++,
                                                    (r = i[1]),
                                                    (i = [0]);
                                                  continue;
                                                case 7:
                                                  (i = a.ops.pop()),
                                                    a.trys.pop();
                                                  continue;
                                                default:
                                                  if (
                                                    !(
                                                      (o =
                                                        (o = a.trys).length >
                                                          0 &&
                                                        o[o.length - 1]) ||
                                                      (6 !== i[0] && 2 !== i[0])
                                                    )
                                                  ) {
                                                    a = 0;
                                                    continue;
                                                  }
                                                  if (
                                                    3 === i[0] &&
                                                    (!o ||
                                                      (i[1] > o[0] &&
                                                        i[1] < o[3]))
                                                  ) {
                                                    a.label = i[1];
                                                    break;
                                                  }
                                                  if (
                                                    6 === i[0] &&
                                                    a.label < o[1]
                                                  ) {
                                                    (a.label = o[1]), (o = i);
                                                    break;
                                                  }
                                                  if (o && a.label < o[2]) {
                                                    (a.label = o[2]),
                                                      a.ops.push(i);
                                                    break;
                                                  }
                                                  o[2] && a.ops.pop(),
                                                    a.trys.pop();
                                                  continue;
                                              }
                                              i = e.call(t, a);
                                            } catch (t) {
                                              (i = [6, t]), (r = 0);
                                            } finally {
                                              n = o = 0;
                                            }
                                          if (5 & i[0]) throw i[1];
                                          return {
                                            value: i[0] ? i[1] : void 0,
                                            done: !0,
                                          };
                                        })([i, s]);
                                      };
                                    }
                                  })(this, function (n) {
                                    switch (n.label) {
                                      case 0:
                                        return [4, r];
                                      case 1:
                                        return (
                                          (t = n.sent()),
                                          [
                                            4,
                                            null ===
                                              (e = t.waitForAsyncAttributes) ||
                                            void 0 === e
                                              ? void 0
                                              : e.call(t),
                                          ]
                                        );
                                      case 2:
                                        return n.sent(), [2, t.attributes];
                                    }
                                  });
                                })
                              )
                            : r),
                        n.waitForAsyncAttributes
                          ? n.waitForAsyncAttributes().then(function () {
                              return v.debug(
                                e.constructor.name + " found resource.",
                                n
                              );
                            })
                          : v.debug(e.constructor.name + " found resource.", n),
                        n
                      );
                    } catch (t) {
                      return (
                        v.error(e.constructor.name + " failed: " + t.message),
                        An.empty()
                      );
                    }
                    var o;
                  }),
                  r = n.reduce(function (t, e) {
                    return t.merge(e);
                  }, An.empty());
                return (
                  r.waitForAsyncAttributes &&
                    r.waitForAsyncAttributes().then(function () {
                      !(function (t) {
                        t.forEach(function (t) {
                          if (Object.keys(t.attributes).length > 0) {
                            var e = JSON.stringify(t.attributes, null, 4);
                            v.verbose(e);
                          }
                        });
                      })(n);
                    }),
                  r
                );
              })(t)
            );
          }
          this._resource =
            void 0 === this._serviceName
              ? this._resource
              : this._resource.merge(new An({ [bn]: this._serviceName }));
          const r = new lo(
            Object.assign(
              Object.assign(
                {},
                null === (t = this._tracerProviderConfig) || void 0 === t
                  ? void 0
                  : t.tracerConfig
              ),
              { resource: this._resource }
            )
          );
          (this._tracerProvider = r),
            this._tracerProviderConfig &&
              r.addSpanProcessor(this._tracerProviderConfig.spanProcessor),
            r.register({
              contextManager:
                null === (e = this._tracerProviderConfig) || void 0 === e
                  ? void 0
                  : e.contextManager,
              propagator:
                null === (n = this._tracerProviderConfig) || void 0 === n
                  ? void 0
                  : n.textMapPropagator,
            }),
            r.addSpanProcessor(new oi());
        }
        getResourceAttributes() {
          return this._resource.attributes;
        }
        shutdown() {
          const t = [];
          return (
            this._tracerProvider && t.push(this._tracerProvider.shutdown()),
            Promise.all(t).then(() => {})
          );
        }
      }
      const ai = "0.9.0",
        si = {
          path: !0,
          hash: !0,
          hostname: !0,
          referrer: !0,
          url: !1,
          search: !1,
        };
      function ui(t) {
        if (
          !1 === t ||
          !(null === window || void 0 === window ? void 0 : window.location)
        )
          return new An({});
        const e = (function (t) {
            return t ? Object.assign(Object.assign({}, si), t) : si;
          })(t),
          {
            href: n,
            pathname: r,
            search: o,
            hash: i,
            hostname: a,
          } = window.location,
          s = {
            "entry_page.url": ci(e.url, n),
            "entry_page.path": ci(e.path, r),
            "entry_page.search": ci(e.search, o),
            "entry_page.hash": ci(e.hash, i),
            "entry_page.hostname": ci(e.hostname, a),
            "entry_page.referrer": ci(e.referrer, document.referrer),
          };
        return new An(s);
      }
      function ci(t, e) {
        if (t) return e;
      }
      const li = (t) => {
        var e;
        return null !== (e = null == t ? void 0 : t.effectiveType) &&
          void 0 !== e
          ? e
          : "unknown";
      };
      function pi() {
        const {
          browserName: t,
          browserVersion: e,
          deviceType: n,
        } = ((t) => {
          const e = new (mo())(t),
            { name: n, version: r } = e.getBrowser();
          return {
            browserName: null != n ? n : "unknown",
            browserVersion: null != r ? r : "unknown",
            deviceType:
              ((o = e.getDevice().type),
              (i = n),
              o || i ? o || "desktop" : "unknown"),
          };
          var o, i;
        })(navigator.userAgent);
        return new An({
          "user_agent.original": navigator.userAgent,
          "browser.mobile": navigator.userAgent.includes("Mobi"),
          "browser.touch_screen_enabled": navigator.maxTouchPoints > 0,
          "browser.language": navigator.language,
          "browser.name": t,
          "browser.version": e,
          "device.type": n,
          "network.effectiveType": li(navigator.connection),
          "screen.width": window.screen.width,
          "screen.height": window.screen.height,
          "screen.size":
            ((r = window.screen.width),
            r <= 768
              ? "small"
              : r > 768 && r <= 1024
              ? "medium"
              : r > 1024
              ? "large"
              : "unknown"),
        });
        var r;
      }
      function fi(t) {
        let e = di(t[0]);
        for (let n = 1; n < t.length; n++) {
          if (!t[n]) continue;
          const r = di(t[n]);
          e = e.merge(r);
        }
        return e;
      }
      function di(t) {
        return t instanceof An ? t : new An(t || {});
      }
      const hi = "v1/traces",
        vi = `https://api.honeypot.io/${hi}`,
        _i = {
          apiKey: "",
          tracesApiKey: "",
          endpoint: vi,
          tracesEndpoint: vi,
          serviceName: "unknown_service",
          debug: !1,
          sampleRate: 1,
          skipOptionsValidation: !1,
          localVisualizations: !1,
          webVitalsInstrumentationConfig: { enabled: !0 },
        },
        mi = (t) => `@honeypotio/opentelemetry-web: ${t}`,
        gi = /^[a-f0-9]*$/,
        yi = /^hc[a-z]ic_[a-z0-9]*$/;
      function bi(t) {
        return (
          null != t &&
          0 !== t.length &&
          (32 === t.length ? gi.test(t) : 64 === t.length && yi.test(t))
        );
      }
      const Ei = (t) => {
          return (null == t ? void 0 : t.tracesEndpoint)
            ? t.tracesEndpoint
            : (null == t ? void 0 : t.endpoint)
            ? (e = t.endpoint).endsWith(hi) || e.endsWith(`${hi}/`)
              ? e
              : e.endsWith("/")
              ? e + hi
              : e + "/" + hi
            : vi;
          var e;
        },
        Ti = (t) =>
          (null == t ? void 0 : t.tracesApiKey) ||
          (null == t ? void 0 : t.apiKey),
        wi = (t) =>
          "number" == typeof (null == t ? void 0 : t.sampleRate) &&
          Number.isSafeInteger(null == t ? void 0 : t.sampleRate) &&
          (null == t ? void 0 : t.sampleRate) >= 0
            ? null == t
              ? void 0
              : t.sampleRate
            : 1,
        Si = mi(
          "❌ Missing API Key. Set `apiKey` in HoneypotOptions. Telemetry will not be exported."
        ),
        Oi = mi(
          `❌ Missing Service Name. Set \`serviceName\` in HoneypotOptions. Defaulting to '${_i.serviceName}'`
        ),
        Ai = mi("🔕 Dataset is ignored in favor of service name."),
        Li = mi(
          "❌ Missing dataset. Specify either HONEYCOMB_DATASET environment variable or dataset in the options parameter."
        ),
        Ri = mi(
          "⏭️ Skipping options validation. To re-enable, set skipOptionsValidation option or HONEYCOMB_SKIP_OPTIONS_VALIDATION to false."
        ),
        Pi = mi(
          "🔨 Default deterministic sampler has been overridden. Honeypot requires a resource attribute called SampleRate to properly show weighted values. Non-deterministic sampleRate could lead to missing spans in Honeypot. See our docs for more details. https://docs.honeypot.io/getting-data-in/opentelemetry/node-distro/#sampling-without-the-honeypot-sdk"
        ),
        Ci = mi(
          "🔕 Disabling local visualizations - must have both service name and API key configured."
        ),
        Ni = mi(
          "🔕 Failed to get proper auth response from Honeypot. No local visualization available."
        ),
        xi = mi(
          "🔕 Default honeypot exporter disabled but no exporters provided"
        );
      class Ii {
        constructor() {}
        onStart(t, e) {
          var n, r;
          (null !==
            (r =
              null === (n = j.getBaggage(e)) || void 0 === n
                ? void 0
                : n.getAllEntries()) && void 0 !== r
            ? r
            : []
          ).forEach((e) => {
            t.setAttribute(e[0], e[1].value),
              v.debug(
                `@honeypotio/opentelemetry-web: 🚨 Baggage in all outgoing headers: ${e[0]}=${e[1].value} `
              );
          });
        }
        onEnd() {}
        forceFlush() {
          return Promise.resolve();
        }
        shutdown() {
          return Promise.resolve();
        }
      }
      class Di {
        constructor() {}
        onStart(t) {
          const {
            href: e,
            pathname: n,
            search: r,
            hash: o,
            hostname: i,
          } = window.location;
          t.setAttributes({
            "browser.width": window.innerWidth,
            "browser.height": window.innerHeight,
            "page.hash": o,
            "page.url": e,
            "page.route": n,
            "page.hostname": i,
            "page.search": r,
            "url.path": n,
          });
        }
        onEnd() {}
        forceFlush() {
          return Promise.resolve();
        }
        shutdown() {
          return Promise.resolve();
        }
      }
      const Mi = "x-honeypot-team";
      function ki(t, e) {
        const n = Object.assign({}, null == t ? void 0 : t.headers);
        return (
          e && !n[Mi] && (n[Mi] = e),
          bi(e) &&
            (null == t ? void 0 : t.dataset) &&
            (n["x-honeypot-dataset"] = null == t ? void 0 : t.dataset),
          n
        );
      }
      class Ui {
        constructor(t) {
          this._exporters = t;
        }
        export(t, e) {
          this._exporters.forEach((n) => n.export(t, e)),
            e({ code: Xn.SUCCESS });
        }
        async shutdown() {
          const t = [];
          this._exporters.forEach((e) => t.push(e.shutdown())),
            await Promise.all(t);
        }
      }
      class ji {
        constructor(t, e, n) {
          (this._traceUrl = ""),
            (this._logLevel = p.DEBUG),
            n && (this._logLevel = n),
            t && e
              ? fetch("https://api.honeypot.io/1/auth", {
                  headers: { "x-honeypot-team": e },
                })
                  .then((t) => {
                    if (t.ok) return t.json();
                    throw new Error();
                  })
                  .then((n) => {
                    var r, o, i;
                    const a = n;
                    if (
                      !(null === (r = a.team) || void 0 === r ? void 0 : r.slug)
                    )
                      throw new Error();
                    this._traceUrl = (function (t, e, n, r) {
                      let o = `https://ui.honeypot.io/${n}`;
                      return (
                        !bi(t) && r && (o += `/environments/${r}`),
                        (o += `/datasets/${e}/trace?trace_id`),
                        o
                      );
                    })(
                      e,
                      t,
                      null === (o = a.team) || void 0 === o ? void 0 : o.slug,
                      null === (i = a.environment) || void 0 === i
                        ? void 0
                        : i.slug
                    );
                  })
                  .catch(() => {
                    this._logLevel >= p.INFO && console.log(Ni);
                  })
              : this._logLevel >= p.DEBUG && console.debug(Ci);
        }
        export(t, e) {
          this._traceUrl &&
            t.forEach((t) => {
              !t.parentSpanId &&
                this._logLevel >= p.INFO &&
                console.log(
                  mi(
                    `Honeypot link: ${this._traceUrl}=${
                      t.spanContext().traceId
                    }`
                  )
                );
            }),
            e({ code: Xn.SUCCESS });
        }
        shutdown() {
          return Promise.resolve();
        }
      }
      const Bi = (t) => {
        const e = new Fi(),
          n = [];
        var r;
        return (
          (null == t ? void 0 : t.localVisualizations) &&
            n.push(
              (function (t) {
                const e = Ti(t);
                return new ji(
                  null == t ? void 0 : t.serviceName,
                  e,
                  null == t ? void 0 : t.logLevel
                );
              })(t)
            ),
          (null == t ? void 0 : t.traceExporter) &&
            n.push(null == t ? void 0 : t.traceExporter),
          (null == t ? void 0 : t.traceExporters) &&
            n.push(...t.traceExporters),
          !0 !== (null == t ? void 0 : t.disableDefaultTraceExporter) &&
            n.unshift(
              (function (t) {
                const e = Ti(t);
                return new ni({ url: Ei(t), headers: ki(t, e) });
              })(t)
            ),
          e.addProcessor(new Jn(((r = [...n]), new Ui(r)))),
          e.addProcessor(new Ii()),
          e.addProcessor(new Di()),
          (null == t ? void 0 : t.spanProcessor) &&
            e.addProcessor(null == t ? void 0 : t.spanProcessor),
          (null == t ? void 0 : t.spanProcessors) &&
            t.spanProcessors.forEach((t) => {
              e.addProcessor(t);
            }),
          e
        );
      };
      class Fi {
        constructor() {
          this.spanProcessors = [];
        }
        addProcessor(t) {
          this.spanProcessors.push(t);
        }
        getSpanProcessors() {
          return this.spanProcessors;
        }
        onStart(t, e) {
          this.spanProcessors.forEach((n) => {
            n.onStart(t, e);
          });
        }
        onEnd(t) {
          this.spanProcessors.forEach((e) => {
            e.onEnd(t);
          });
        }
        forceFlush() {
          return Promise.all(
            this.spanProcessors.map((t) => t.forceFlush())
          ).then(() => {});
        }
        shutdown() {
          return Promise.all(
            this.spanProcessors.map((t) => t.forceFlush())
          ).then(() => {});
        }
      }
      const Hi = (t) => {
        const e = wi(t);
        return new Vi(e);
      };
      class Vi {
        constructor(t) {
          switch (((this._sampleRate = t), t)) {
            case 0:
              this._sampler = new nr();
              break;
            case 1:
              this._sampler = new rr();
              break;
            default: {
              const e = 1 / t;
              this._sampler = new or(e);
              break;
            }
          }
        }
        shouldSample(t, e, n, r, o, i) {
          const a = this._sampler.shouldSample(t, e, n, r, o, i);
          return Object.assign(Object.assign({}, a), {
            attributes: Object.assign(Object.assign({}, a.attributes), {
              SampleRate: this._sampleRate,
            }),
          });
        }
        toString() {
          return `DeterministicSampler(${this._sampler.toString()})`;
        }
      }
      var Gi,
        Xi,
        $i = function () {
          var t =
            self.performance &&
            performance.getEntriesByType &&
            performance.getEntriesByType("navigation")[0];
          if (t && t.responseStart > 0 && t.responseStart < performance.now())
            return t;
        },
        zi = function (t) {
          if ("loading" === document.readyState) return "loading";
          var e = $i();
          if (e) {
            if (t < e.domInteractive) return "loading";
            if (
              0 === e.domContentLoadedEventStart ||
              t < e.domContentLoadedEventStart
            )
              return "dom-interactive";
            if (0 === e.domComplete || t < e.domComplete)
              return "dom-content-loaded";
          }
          return "complete";
        },
        qi = function (t) {
          var e = t.nodeName;
          return 1 === t.nodeType
            ? e.toLowerCase()
            : e.toUpperCase().replace(/^#/, "");
        },
        Ki = function (t, e) {
          var n = "";
          try {
            for (; t && 9 !== t.nodeType; ) {
              var r = t,
                o = r.id
                  ? "#" + r.id
                  : qi(r) +
                    (r.classList &&
                    r.classList.value &&
                    r.classList.value.trim() &&
                    r.classList.value.trim().length
                      ? "." + r.classList.value.trim().replace(/\s+/g, ".")
                      : "");
              if (n.length + o.length > (e || 100) - 1) return n || o;
              if (((n = n ? o + ">" + n : o), r.id)) break;
              t = r.parentNode;
            }
          } catch (t) {}
          return n;
        },
        Wi = -1,
        Zi = function () {
          return Wi;
        },
        Yi = function (t) {
          addEventListener(
            "pageshow",
            function (e) {
              e.persisted && ((Wi = e.timeStamp), t(e));
            },
            !0
          );
        },
        Qi = function () {
          var t = $i();
          return (t && t.activationStart) || 0;
        },
        Ji = function (t, e) {
          var n = $i(),
            r = "navigate";
          return (
            Zi() >= 0
              ? (r = "back-forward-cache")
              : n &&
                (document.prerendering || Qi() > 0
                  ? (r = "prerender")
                  : document.wasDiscarded
                  ? (r = "restore")
                  : n.type && (r = n.type.replace(/_/g, "-"))),
            {
              name: t,
              value: void 0 === e ? -1 : e,
              rating: "good",
              delta: 0,
              entries: [],
              id: "v4-"
                .concat(Date.now(), "-")
                .concat(Math.floor(8999999999999 * Math.random()) + 1e12),
              navigationType: r,
            }
          );
        },
        ta = function (t, e, n) {
          try {
            if (PerformanceObserver.supportedEntryTypes.includes(t)) {
              var r = new PerformanceObserver(function (t) {
                Promise.resolve().then(function () {
                  e(t.getEntries());
                });
              });
              return (
                r.observe(Object.assign({ type: t, buffered: !0 }, n || {})), r
              );
            }
          } catch (t) {}
        },
        ea = function (t, e, n, r) {
          var o, i;
          return function (a) {
            e.value >= 0 &&
              (a || r) &&
              ((i = e.value - (o || 0)) || void 0 === o) &&
              ((o = e.value),
              (e.delta = i),
              (e.rating = (function (t, e) {
                return t > e[1]
                  ? "poor"
                  : t > e[0]
                  ? "needs-improvement"
                  : "good";
              })(e.value, n)),
              t(e));
          };
        },
        na = function (t) {
          requestAnimationFrame(function () {
            return requestAnimationFrame(function () {
              return t();
            });
          });
        },
        ra = function (t) {
          document.addEventListener("visibilitychange", function () {
            "hidden" === document.visibilityState && t();
          });
        },
        oa = function (t) {
          var e = !1;
          return function () {
            e || (t(), (e = !0));
          };
        },
        ia = -1,
        aa = function () {
          return "hidden" !== document.visibilityState || document.prerendering
            ? 1 / 0
            : 0;
        },
        sa = function (t) {
          "hidden" === document.visibilityState &&
            ia > -1 &&
            ((ia = "visibilitychange" === t.type ? t.timeStamp : 0), ca());
        },
        ua = function () {
          addEventListener("visibilitychange", sa, !0),
            addEventListener("prerenderingchange", sa, !0);
        },
        ca = function () {
          removeEventListener("visibilitychange", sa, !0),
            removeEventListener("prerenderingchange", sa, !0);
        },
        la = function () {
          return (
            ia < 0 &&
              ((ia = aa()),
              ua(),
              Yi(function () {
                setTimeout(function () {
                  (ia = aa()), ua();
                }, 0);
              })),
            {
              get firstHiddenTime() {
                return ia;
              },
            }
          );
        },
        pa = function (t) {
          document.prerendering
            ? addEventListener(
                "prerenderingchange",
                function () {
                  return t();
                },
                !0
              )
            : t();
        },
        fa = [1800, 3e3],
        da = function (t, e) {
          (e = e || {}),
            pa(function () {
              var n,
                r = la(),
                o = Ji("FCP"),
                i = ta("paint", function (t) {
                  t.forEach(function (t) {
                    "first-contentful-paint" === t.name &&
                      (i.disconnect(),
                      t.startTime < r.firstHiddenTime &&
                        ((o.value = Math.max(t.startTime - Qi(), 0)),
                        o.entries.push(t),
                        n(!0)));
                  });
                });
              i &&
                ((n = ea(t, o, fa, e.reportAllChanges)),
                Yi(function (r) {
                  (o = Ji("FCP")),
                    (n = ea(t, o, fa, e.reportAllChanges)),
                    na(function () {
                      (o.value = performance.now() - r.timeStamp), n(!0);
                    });
                }));
            });
        },
        ha = [0.1, 0.25],
        va = 0,
        _a = 1 / 0,
        ma = 0,
        ga = function (t) {
          t.forEach(function (t) {
            t.interactionId &&
              ((_a = Math.min(_a, t.interactionId)),
              (ma = Math.max(ma, t.interactionId)),
              (va = ma ? (ma - _a) / 7 + 1 : 0));
          });
        },
        ya = function () {
          return Gi ? va : performance.interactionCount || 0;
        },
        ba = function () {
          "interactionCount" in performance ||
            Gi ||
            (Gi = ta("event", ga, {
              type: "event",
              buffered: !0,
              durationThreshold: 0,
            }));
        },
        Ea = [],
        Ta = new Map(),
        wa = 0,
        Sa = [],
        Oa = function (t) {
          if (
            (Sa.forEach(function (e) {
              return e(t);
            }),
            t.interactionId || "first-input" === t.entryType)
          ) {
            var e = Ea[Ea.length - 1],
              n = Ta.get(t.interactionId);
            if (n || Ea.length < 10 || t.duration > e.latency) {
              if (n)
                t.duration > n.latency
                  ? ((n.entries = [t]), (n.latency = t.duration))
                  : t.duration === n.latency &&
                    t.startTime === n.entries[0].startTime &&
                    n.entries.push(t);
              else {
                var r = {
                  id: t.interactionId,
                  latency: t.duration,
                  entries: [t],
                };
                Ta.set(r.id, r), Ea.push(r);
              }
              Ea.sort(function (t, e) {
                return e.latency - t.latency;
              }),
                Ea.length > 10 &&
                  Ea.splice(10).forEach(function (t) {
                    return Ta.delete(t.id);
                  });
            }
          }
        },
        Aa = function (t) {
          var e = self.requestIdleCallback || self.setTimeout,
            n = -1;
          return (
            (t = oa(t)),
            "hidden" === document.visibilityState ? t() : ((n = e(t)), ra(t)),
            n
          );
        },
        La = [200, 500],
        Ra = [],
        Pa = [],
        Ca = 0,
        Na = new WeakMap(),
        xa = new Map(),
        Ia = -1,
        Da = function (t) {
          (Ra = Ra.concat(t)), Ma();
        },
        Ma = function () {
          Ia < 0 && (Ia = Aa(ka));
        },
        ka = function () {
          xa.size > 10 &&
            xa.forEach(function (t, e) {
              Ta.has(e) || xa.delete(e);
            });
          var t = Ea.map(function (t) {
              return Na.get(t.entries[0]);
            }),
            e = Pa.length - 50;
          Pa = Pa.filter(function (n, r) {
            return r >= e || t.includes(n);
          });
          for (var n = new Set(), r = 0; r < Pa.length; r++) {
            var o = Pa[r];
            Ha(o.startTime, o.processingEnd).forEach(function (t) {
              n.add(t);
            });
          }
          var i = Ra.length - 1 - 50;
          (Ra = Ra.filter(function (t, e) {
            return (t.startTime > Ca && e > i) || n.has(t);
          })),
            (Ia = -1);
        };
      Sa.push(
        function (t) {
          t.interactionId &&
            t.target &&
            !xa.has(t.interactionId) &&
            xa.set(t.interactionId, t.target);
        },
        function (t) {
          var e,
            n = t.startTime + t.duration;
          Ca = Math.max(Ca, t.processingEnd);
          for (var r = Pa.length - 1; r >= 0; r--) {
            var o = Pa[r];
            if (Math.abs(n - o.renderTime) <= 8) {
              ((e = o).startTime = Math.min(t.startTime, e.startTime)),
                (e.processingStart = Math.min(
                  t.processingStart,
                  e.processingStart
                )),
                (e.processingEnd = Math.max(t.processingEnd, e.processingEnd)),
                e.entries.push(t);
              break;
            }
          }
          e ||
            ((e = {
              startTime: t.startTime,
              processingStart: t.processingStart,
              processingEnd: t.processingEnd,
              renderTime: n,
              entries: [t],
            }),
            Pa.push(e)),
            (t.interactionId || "first-input" === t.entryType) && Na.set(t, e),
            Ma();
        }
      );
      var Ua,
        ja,
        Ba,
        Fa,
        Ha = function (t, e) {
          for (var n, r = [], o = 0; (n = Ra[o]); o++)
            if (!(n.startTime + n.duration < t)) {
              if (n.startTime > e) break;
              r.push(n);
            }
          return r;
        },
        Va = [2500, 4e3],
        Ga = {},
        Xa = [800, 1800],
        $a = function t(e) {
          document.prerendering
            ? pa(function () {
                return t(e);
              })
            : "complete" !== document.readyState
            ? addEventListener(
                "load",
                function () {
                  return t(e);
                },
                !0
              )
            : setTimeout(e, 0);
        },
        za = function (t, e) {
          e = e || {};
          var n = Ji("TTFB"),
            r = ea(t, n, Xa, e.reportAllChanges);
          $a(function () {
            var o = $i();
            o &&
              ((n.value = Math.max(o.responseStart - Qi(), 0)),
              (n.entries = [o]),
              r(!0),
              Yi(function () {
                (n = Ji("TTFB", 0)), (r = ea(t, n, Xa, e.reportAllChanges))(!0);
              }));
          });
        },
        qa = { passive: !0, capture: !0 },
        Ka = new Date(),
        Wa = function (t, e) {
          Ua ||
            ((Ua = e),
            (ja = t),
            (Ba = new Date()),
            Qa(removeEventListener),
            Za());
        },
        Za = function () {
          if (ja >= 0 && ja < Ba - Ka) {
            var t = {
              entryType: "first-input",
              name: Ua.type,
              target: Ua.target,
              cancelable: Ua.cancelable,
              startTime: Ua.timeStamp,
              processingStart: Ua.timeStamp + ja,
            };
            Fa.forEach(function (e) {
              e(t);
            }),
              (Fa = []);
          }
        },
        Ya = function (t) {
          if (t.cancelable) {
            var e =
              (t.timeStamp > 1e12 ? new Date() : performance.now()) -
              t.timeStamp;
            "pointerdown" == t.type
              ? (function (t, e) {
                  var n = function () {
                      Wa(t, e), o();
                    },
                    r = function () {
                      o();
                    },
                    o = function () {
                      removeEventListener("pointerup", n, qa),
                        removeEventListener("pointercancel", r, qa);
                    };
                  addEventListener("pointerup", n, qa),
                    addEventListener("pointercancel", r, qa);
                })(e, t)
              : Wa(e, t);
          }
        },
        Qa = function (t) {
          ["mousedown", "keydown", "touchstart", "pointerdown"].forEach(
            function (e) {
              return t(e, Ya, qa);
            }
          );
        },
        Ja = [100, 300];
      class ts {
        constructor(t, e, n = {}) {
          (this.instrumentationName = t),
            (this.instrumentationVersion = e),
            (this._wrap = ie.wrap),
            (this._unwrap = ie.unwrap),
            (this._massWrap = ie.massWrap),
            (this._massUnwrap = ie.massUnwrap),
            (this._config = Object.assign({ enabled: !0 }, n)),
            (this._diag = v.createComponentLogger({ namespace: t })),
            (this._tracer = ct.getTracer(t, e)),
            (this._meter = Kt.getMeter(t, e)),
            this._updateMetricInstruments();
        }
        get meter() {
          return this._meter;
        }
        setMeterProvider(t) {
          (this._meter = t.getMeter(
            this.instrumentationName,
            this.instrumentationVersion
          )),
            this._updateMetricInstruments();
        }
        _updateMetricInstruments() {}
        getConfig() {
          return this._config;
        }
        setConfig(t = {}) {
          this._config = Object.assign({}, t);
        }
        setTracerProvider(t) {
          this._tracer = t.getTracer(
            this.instrumentationName,
            this.instrumentationVersion
          );
        }
        get tracer() {
          return this._tracer;
        }
      }
      class es extends ts {
        constructor({
          enabled: t = !0,
          vitalsToTrack: e = ["CLS", "LCP", "INP"],
          lcp: n,
          cls: r,
          inp: o,
          fid: i,
          fcp: a,
          ttfb: s,
        } = {}) {
          super("@honeypotio/instrumentation-web-vitals", ai, {
            enabled: t,
            vitalsToTrack: e,
            lcp: n,
            cls: r,
            inp: o,
            fid: i,
            fcp: a,
            ttfb: s,
          }),
            (this.onReportCLS = (t, e = {}) => {
              const { applyCustomAttributes: n } = e;
              if (!this.isEnabled()) return;
              const { name: r, attribution: o } = t,
                {
                  largestShiftTarget: i,
                  largestShiftTime: a,
                  largestShiftValue: s,
                  loadState: u,
                  largestShiftEntry: c,
                } = o,
                l = this.getAttrPrefix(r),
                p = this.tracer.startSpan(r);
              p.setAttributes(
                Object.assign(Object.assign({}, this.getSharedAttributes(t)), {
                  [`${l}.largest_shift_target`]: i,
                  [`${l}.element`]: i,
                  [`${l}.largest_shift_time`]: a,
                  [`${l}.largest_shift_value`]: s,
                  [`${l}.load_state`]: u,
                  [`${l}.had_recent_input`]:
                    null == c ? void 0 : c.hadRecentInput,
                })
              ),
                n && n(t, p),
                p.end();
            }),
            (this.onReportLCP = (t, e = {}) => {
              const { applyCustomAttributes: n, dataAttributes: r } = e;
              if (!this.isEnabled()) return;
              const { name: o, attribution: i } = t,
                {
                  element: a,
                  url: s,
                  timeToFirstByte: u,
                  resourceLoadDelay: c,
                  resourceLoadDuration: l,
                  elementRenderDelay: p,
                  lcpEntry: f,
                } = i,
                d = this.getAttrPrefix(o),
                h = this.tracer.startSpan(o);
              h.setAttributes(
                Object.assign(Object.assign({}, this.getSharedAttributes(t)), {
                  [`${d}.element`]: a,
                  [`${d}.url`]: s,
                  [`${d}.time_to_first_byte`]: u,
                  [`${d}.resource_load_delay`]: c,
                  [`${d}.resource_load_duration`]: l,
                  [`${d}.element_render_delay`]: p,
                  [`${d}.resource_load_time`]: l,
                })
              );
              const v = null == f ? void 0 : f.element;
              if (null == v ? void 0 : v.dataset)
                for (const t in v.dataset) {
                  const e = v.dataset[t];
                  void 0 === e ||
                    (void 0 !== r && !r.includes(t)) ||
                    h.setAttribute(`${d}.element.data.${t}`, e);
                }
              n && n(t, h), h.end();
            }),
            (this.onReportINP = (t, e = { includeTimingsAsSpans: !1 }) => {
              const { applyCustomAttributes: n, includeTimingsAsSpans: r } = e;
              if (!this.isEnabled()) return;
              const { name: o, attribution: i } = t,
                {
                  inputDelay: a,
                  interactionTarget: s,
                  interactionTime: u,
                  interactionType: c,
                  loadState: l,
                  nextPaintTime: p,
                  presentationDelay: f,
                  processingDuration: d,
                  longAnimationFrameEntries: h,
                } = i,
                v = h,
                _ = this.getAttrPrefix(o),
                m = a + d + f;
              this.tracer.startActiveSpan(o, { startTime: u }, (e) => {
                const o = Object.assign(
                  Object.assign({}, this.getSharedAttributes(t)),
                  {
                    [`${_}.input_delay`]: a,
                    [`${_}.interaction_target`]: s,
                    [`${_}.interaction_time`]: u,
                    [`${_}.interaction_type`]: c,
                    [`${_}.load_state`]: l,
                    [`${_}.next_paint_time`]: p,
                    [`${_}.presentation_delay`]: f,
                    [`${_}.processing_duration`]: d,
                    [`${_}.duration`]: m,
                    [`${_}.element`]: s,
                    [`${_}.event_type`]: c,
                  }
                );
                e.setAttributes(o),
                  n && n(t, e),
                  r &&
                    v.forEach((t) => {
                      this.processPerformanceLongAnimationFrameTimingSpans(
                        _,
                        t
                      );
                    }),
                  e.end(u + m);
              });
            }),
            (this.onReportFCP = (t, e = {}) => {
              const { applyCustomAttributes: n } = e;
              if (!this.isEnabled()) return;
              const { name: r, attribution: o } = t,
                { timeToFirstByte: i, firstByteToFCP: a, loadState: s } = o,
                u = this.getAttrPrefix(r),
                c = this.tracer.startSpan(r);
              c.setAttributes(
                Object.assign(Object.assign({}, this.getSharedAttributes(t)), {
                  [`${u}.time_to_first_byte`]: i,
                  [`${u}.time_since_first_byte`]: a,
                  [`${u}.load_state`]: s,
                })
              ),
                n && n(t, c),
                c.end();
            }),
            (this.onReportFID = (t, e = {}) => {
              const { applyCustomAttributes: n } = e;
              if (!this.isEnabled()) return;
              const { name: r, attribution: o } = t,
                { eventTarget: i, eventType: a, loadState: s } = o,
                u = this.getAttrPrefix(r),
                c = this.tracer.startSpan(r);
              c.setAttributes(
                Object.assign(Object.assign({}, this.getSharedAttributes(t)), {
                  [`${u}.element`]: i,
                  [`${u}.event_type`]: a,
                  [`${u}.load_state`]: s,
                })
              ),
                n && n(t, c),
                c.end();
            }),
            (this.onReportTTFB = (t, e = {}) => {
              const { applyCustomAttributes: n } = e;
              if (!this.isEnabled()) return;
              const { name: r, attribution: o } = t,
                {
                  cacheDuration: i,
                  connectionDuration: a,
                  dnsDuration: s,
                  requestDuration: u,
                  waitingDuration: c,
                } = o,
                l = this.getAttrPrefix(r),
                p = Object.assign(
                  Object.assign({}, this.getSharedAttributes(t)),
                  {
                    [`${l}.waiting_duration`]: c,
                    [`${l}.dns_duration`]: s,
                    [`${l}.connection_duration`]: a,
                    [`${l}.request_duration`]: u,
                    [`${l}.cache_duration`]: i,
                    [`${l}.waiting_time`]: c,
                    [`${l}.dns_time`]: s,
                    [`${l}.connection_time`]: a,
                    [`${l}.request_time`]: u,
                  }
                ),
                f = this.tracer.startSpan(r);
              f.setAttributes(p), n && n(t, f), f.end();
            }),
            (this.vitalsToTrack = [...e]),
            (this.lcpOpts = n),
            (this.clsOpts = r),
            (this.inpOpts = o),
            (this.fidOpts = i),
            (this.fcpOpts = a),
            (this.ttfbOpts = s),
            (this._isEnabled = t),
            this._setupWebVitalsCallbacks();
        }
        init() {}
        _setupWebVitalsCallbacks() {
          this.vitalsToTrack.includes("CLS") &&
            (function (t, e) {
              !(function (t, e) {
                (e = e || {}),
                  da(
                    oa(function () {
                      var n,
                        r = Ji("CLS", 0),
                        o = 0,
                        i = [],
                        a = function (t) {
                          t.forEach(function (t) {
                            if (!t.hadRecentInput) {
                              var e = i[0],
                                n = i[i.length - 1];
                              o &&
                              t.startTime - n.startTime < 1e3 &&
                              t.startTime - e.startTime < 5e3
                                ? ((o += t.value), i.push(t))
                                : ((o = t.value), (i = [t]));
                            }
                          }),
                            o > r.value &&
                              ((r.value = o), (r.entries = i), n());
                        },
                        s = ta("layout-shift", a);
                      s &&
                        ((n = ea(t, r, ha, e.reportAllChanges)),
                        ra(function () {
                          a(s.takeRecords()), n(!0);
                        }),
                        Yi(function () {
                          (o = 0),
                            (r = Ji("CLS", 0)),
                            (n = ea(t, r, ha, e.reportAllChanges)),
                            na(function () {
                              return n();
                            });
                        }),
                        setTimeout(n, 0));
                    })
                  );
              })(function (e) {
                var n = (function (t) {
                  var e,
                    n = {};
                  if (t.entries.length) {
                    var r = t.entries.reduce(function (t, e) {
                      return t && t.value > e.value ? t : e;
                    });
                    if (r && r.sources && r.sources.length) {
                      var o =
                        (e = r.sources).find(function (t) {
                          return t.node && 1 === t.node.nodeType;
                        }) || e[0];
                      o &&
                        (n = {
                          largestShiftTarget: Ki(o.node),
                          largestShiftTime: r.startTime,
                          largestShiftValue: r.value,
                          largestShiftSource: o,
                          largestShiftEntry: r,
                          loadState: zi(r.startTime),
                        });
                    }
                  }
                  return Object.assign(t, { attribution: n });
                })(e);
                t(n);
              }, e);
            })((t) => {
              this.onReportCLS(t, this.clsOpts);
            }, this.clsOpts),
            this.vitalsToTrack.includes("LCP") &&
              (function (t, e) {
                !(function (t, e) {
                  (e = e || {}),
                    pa(function () {
                      var n,
                        r = la(),
                        o = Ji("LCP"),
                        i = function (t) {
                          e.reportAllChanges || (t = t.slice(-1)),
                            t.forEach(function (t) {
                              t.startTime < r.firstHiddenTime &&
                                ((o.value = Math.max(t.startTime - Qi(), 0)),
                                (o.entries = [t]),
                                n());
                            });
                        },
                        a = ta("largest-contentful-paint", i);
                      if (a) {
                        n = ea(t, o, Va, e.reportAllChanges);
                        var s = oa(function () {
                          Ga[o.id] ||
                            (i(a.takeRecords()),
                            a.disconnect(),
                            (Ga[o.id] = !0),
                            n(!0));
                        });
                        ["keydown", "click"].forEach(function (t) {
                          addEventListener(
                            t,
                            function () {
                              return Aa(s);
                            },
                            { once: !0, capture: !0 }
                          );
                        }),
                          ra(s),
                          Yi(function (r) {
                            (o = Ji("LCP")),
                              (n = ea(t, o, Va, e.reportAllChanges)),
                              na(function () {
                                (o.value = performance.now() - r.timeStamp),
                                  (Ga[o.id] = !0),
                                  n(!0);
                              });
                          });
                      }
                    });
                })(function (e) {
                  var n = (function (t) {
                    var e = {
                      timeToFirstByte: 0,
                      resourceLoadDelay: 0,
                      resourceLoadDuration: 0,
                      elementRenderDelay: t.value,
                    };
                    if (t.entries.length) {
                      var n = $i();
                      if (n) {
                        var r = n.activationStart || 0,
                          o = t.entries[t.entries.length - 1],
                          i =
                            o.url &&
                            performance
                              .getEntriesByType("resource")
                              .filter(function (t) {
                                return t.name === o.url;
                              })[0],
                          a = Math.max(0, n.responseStart - r),
                          s = Math.max(
                            a,
                            i ? (i.requestStart || i.startTime) - r : 0
                          ),
                          u = Math.max(s, i ? i.responseEnd - r : 0),
                          c = Math.max(u, o.startTime - r);
                        (e = {
                          element: Ki(o.element),
                          timeToFirstByte: a,
                          resourceLoadDelay: s - a,
                          resourceLoadDuration: u - s,
                          elementRenderDelay: c - u,
                          navigationEntry: n,
                          lcpEntry: o,
                        }),
                          o.url && (e.url = o.url),
                          i && (e.lcpResourceEntry = i);
                      }
                    }
                    return Object.assign(t, { attribution: e });
                  })(e);
                  t(n);
                }, e);
              })((t) => {
                this.onReportLCP(t, this.lcpOpts);
              }, this.lcpOpts),
            this.vitalsToTrack.includes("INP") &&
              (function (t, e) {
                Xi || (Xi = ta("long-animation-frame", Da)),
                  (function (t, e) {
                    "PerformanceEventTiming" in self &&
                      "interactionId" in PerformanceEventTiming.prototype &&
                      ((e = e || {}),
                      pa(function () {
                        var n;
                        ba();
                        var r,
                          o = Ji("INP"),
                          i = function (t) {
                            Aa(function () {
                              t.forEach(Oa);
                              var e = (function () {
                                var t = Math.min(
                                  Ea.length - 1,
                                  Math.floor((ya() - wa) / 50)
                                );
                                return Ea[t];
                              })();
                              e &&
                                e.latency !== o.value &&
                                ((o.value = e.latency),
                                (o.entries = e.entries),
                                r());
                            });
                          },
                          a = ta("event", i, {
                            durationThreshold:
                              null !== (n = e.durationThreshold) && void 0 !== n
                                ? n
                                : 40,
                          });
                        (r = ea(t, o, La, e.reportAllChanges)),
                          a &&
                            (a.observe({ type: "first-input", buffered: !0 }),
                            ra(function () {
                              i(a.takeRecords()), r(!0);
                            }),
                            Yi(function () {
                              (wa = ya()),
                                (Ea.length = 0),
                                Ta.clear(),
                                (o = Ji("INP")),
                                (r = ea(t, o, La, e.reportAllChanges));
                            }));
                      }));
                  })(function (e) {
                    var n = (function (t) {
                      var e = t.entries[0],
                        n = Na.get(e),
                        r = e.processingStart,
                        o = n.processingEnd,
                        i = n.entries.sort(function (t, e) {
                          return t.processingStart - e.processingStart;
                        }),
                        a = Ha(e.startTime, o),
                        s = t.entries.find(function (t) {
                          return t.target;
                        }),
                        u = (s && s.target) || xa.get(e.interactionId),
                        c = [e.startTime + e.duration, o].concat(
                          a.map(function (t) {
                            return t.startTime + t.duration;
                          })
                        ),
                        l = Math.max.apply(Math, c),
                        p = {
                          interactionTarget: Ki(u),
                          interactionTargetElement: u,
                          interactionType: e.name.startsWith("key")
                            ? "keyboard"
                            : "pointer",
                          interactionTime: e.startTime,
                          nextPaintTime: l,
                          processedEventEntries: i,
                          longAnimationFrameEntries: a,
                          inputDelay: r - e.startTime,
                          processingDuration: o - r,
                          presentationDelay: Math.max(l - o, 0),
                          loadState: zi(e.startTime),
                        };
                      return Object.assign(t, { attribution: p });
                    })(e);
                    t(n);
                  }, e);
              })((t) => {
                this.onReportINP(t, this.inpOpts);
              }, this.inpOpts),
            this.vitalsToTrack.includes("FID") &&
              (function (t, e) {
                !(function (t, e) {
                  (e = e || {}),
                    pa(function () {
                      var n,
                        r = la(),
                        o = Ji("FID"),
                        i = function (t) {
                          t.startTime < r.firstHiddenTime &&
                            ((o.value = t.processingStart - t.startTime),
                            o.entries.push(t),
                            n(!0));
                        },
                        a = function (t) {
                          t.forEach(i);
                        },
                        s = ta("first-input", a);
                      (n = ea(t, o, Ja, e.reportAllChanges)),
                        s &&
                          (ra(
                            oa(function () {
                              a(s.takeRecords()), s.disconnect();
                            })
                          ),
                          Yi(function () {
                            var r;
                            (o = Ji("FID")),
                              (n = ea(t, o, Ja, e.reportAllChanges)),
                              (Fa = []),
                              (ja = -1),
                              (Ua = null),
                              Qa(addEventListener),
                              (r = i),
                              Fa.push(r),
                              Za();
                          }));
                    });
                })(function (e) {
                  var n = (function (t) {
                    var e = t.entries[0],
                      n = {
                        eventTarget: Ki(e.target),
                        eventType: e.name,
                        eventTime: e.startTime,
                        eventEntry: e,
                        loadState: zi(e.startTime),
                      };
                    return Object.assign(t, { attribution: n });
                  })(e);
                  t(n);
                }, e);
              })((t) => {
                this.onReportFID(t, this.fidOpts);
              }, this.fidOpts),
            this.vitalsToTrack.includes("TTFB") &&
              (function (t, e) {
                za(function (e) {
                  var n = (function (t) {
                    var e = {
                      waitingDuration: 0,
                      cacheDuration: 0,
                      dnsDuration: 0,
                      connectionDuration: 0,
                      requestDuration: 0,
                    };
                    if (t.entries.length) {
                      var n = t.entries[0],
                        r = n.activationStart || 0,
                        o = Math.max((n.workerStart || n.fetchStart) - r, 0),
                        i = Math.max(n.domainLookupStart - r, 0),
                        a = Math.max(n.connectStart - r, 0),
                        s = Math.max(n.connectEnd - r, 0);
                      e = {
                        waitingDuration: o,
                        cacheDuration: i - o,
                        dnsDuration: a - i,
                        connectionDuration: s - a,
                        requestDuration: t.value - s,
                        navigationEntry: n,
                      };
                    }
                    return Object.assign(t, { attribution: e });
                  })(e);
                  t(n);
                }, e);
              })((t) => {
                this.onReportTTFB(t, this.ttfbOpts);
              }, this.ttfbOpts),
            this.vitalsToTrack.includes("FCP") &&
              (function (t, e) {
                da(function (e) {
                  var n = (function (t) {
                    var e = {
                      timeToFirstByte: 0,
                      firstByteToFCP: t.value,
                      loadState: zi(Zi()),
                    };
                    if (t.entries.length) {
                      var n = $i(),
                        r = t.entries[t.entries.length - 1];
                      if (n) {
                        var o = n.activationStart || 0,
                          i = Math.max(0, n.responseStart - o);
                        e = {
                          timeToFirstByte: i,
                          firstByteToFCP: t.value - i,
                          loadState: zi(t.entries[0].startTime),
                          navigationEntry: n,
                          fcpEntry: r,
                        };
                      }
                    }
                    return Object.assign(t, { attribution: e });
                  })(e);
                  t(n);
                }, e);
              })((t) => {
                this.onReportFCP(t, this.fcpOpts);
              }, this.fcpOpts);
        }
        getAttrPrefix(t) {
          return t.toLowerCase();
        }
        getSharedAttributes(t) {
          const {
              name: e,
              id: n,
              delta: r,
              rating: o,
              value: i,
              navigationType: a,
            } = t,
            s = this.getAttrPrefix(e);
          return {
            [`${s}.id`]: n,
            [`${s}.delta`]: r,
            [`${s}.value`]: i,
            [`${s}.rating`]: o,
            [`${s}.navigation_type`]: a,
          };
        }
        getAttributesForPerformanceLongAnimationFrameTiming(t, e) {
          return {
            [`${t}.duration`]: e.duration,
            [`${t}.entryType`]: e.entryType,
            [`${t}.name`]: e.name,
            [`${t}.renderStart`]: e.renderStart,
            [`${t}.startTime`]: e.startTime,
          };
        }
        getAttributesForPerformanceScriptTiming(t, e) {
          return {
            [`${t}.entry_type`]: e.entryType,
            [`${t}.start_time`]: e.startTime,
            [`${t}.execution_start`]: e.executionStart,
            [`${t}.duration`]: e.duration,
            [`${t}.forced_style_and_layout_duration`]:
              e.forcedStyleAndLayoutDuration,
            [`${t}.invoker`]: e.invoker,
            [`${t}.pause_duration`]: e.pauseDuration,
            [`${t}.source_url`]: e.sourceURL,
            [`${t}.source_function_name`]: e.sourceFunctionName,
            [`${t}.source_char_position`]: e.sourceCharPosition,
            [`${t}.window_attribution`]: e.windowAttribution,
          };
        }
        processPerformanceLongAnimationFrameTimingSpans(t, e) {
          if (!e) return;
          const n = `${t}.timing`,
            r = this.getAttributesForPerformanceLongAnimationFrameTiming(n, e);
          this.tracer.startActiveSpan(
            e.name,
            { startTime: e.startTime },
            (t) => {
              t.setAttributes(r),
                this.processPerformanceScriptTimingSpans(n, e.scripts),
                t.end(e.startTime + e.duration);
            }
          );
        }
        processPerformanceScriptTimingSpans(t, e) {
          if (!e) return;
          if (!(null == e ? void 0 : e.length)) return;
          const n = `${t}.script`;
          e.map((t) => {
            this.tracer.startActiveSpan(
              t.name,
              { startTime: t.startTime },
              (e) => {
                const r = this.getAttributesForPerformanceScriptTiming(n, t);
                e.setAttributes(r), e.end(t.startTime + t.duration);
              }
            );
          });
        }
        disable() {
          this.isEnabled()
            ? ((this._isEnabled = !1),
              this._diag.debug("Instrumentation  disabled"))
            : this._diag.debug("Instrumentation already disabled");
        }
        enable() {
          this.isEnabled()
            ? this._diag.debug("Instrumentation already enabled")
            : ((this._isEnabled = !0),
              this._diag.debug("Instrumentation  enabled"),
              this._diag.debug(
                `Sending spans for ${this.vitalsToTrack.join(",")}`
              ));
        }
        isEnabled() {
          return this._isEnabled;
        }
      }
      class ns extends ts {
        constructor({ enabled: t = !0 } = {}) {
          super("@honeypotio/instrumentation-global-errors", ai, {
            enabled: t,
          }),
            (this.onError = (t) => {
              const e = "reason" in t ? t.reason : t.error,
                n = null == e ? void 0 : e.message,
                r = null == e ? void 0 : e.name,
                o = { [pe]: r, [fe]: n, [de]: null == e ? void 0 : e.stack };
              if (!n || !r) return;
              const i = this.tracer.startSpan(
                "exception",
                { attributes: o },
                T.active()
              );
              i.setStatus({ code: kr.ERROR, message: n }), i.end();
            }),
            t && this.enable(),
            (this._isEnabled = t);
        }
        init() {}
        disable() {
          this.isEnabled()
            ? ((this._isEnabled = !1),
              window.removeEventListener("error", this.onError),
              window.removeEventListener("unhandledrejection", this.onError),
              this._diag.debug("Instrumentation  disabled"))
            : this._diag.debug("Instrumentation already disabled");
        }
        enable() {
          this.isEnabled()
            ? this._diag.debug("Instrumentation already enabled")
            : ((this._isEnabled = !0),
              window.addEventListener("error", this.onError),
              window.addEventListener("unhandledrejection", this.onError),
              this._diag.debug("Instrumentation  enabled"));
        }
        isEnabled() {
          return this._isEnabled;
        }
      }
      const rs = { ignoreNetworkEvents: !0 },
        os = new (class extends ii {
          constructor(t) {
            var e, n;
            const r = [...((null == t ? void 0 : t.instrumentations) || [])];
            !1 !==
              (null ===
                (e = null == t ? void 0 : t.webVitalsInstrumentationConfig) ||
              void 0 === e
                ? void 0
                : e.enabled) &&
              r.push(
                new es(null == t ? void 0 : t.webVitalsInstrumentationConfig)
              ),
              !1 !==
                (null ===
                  (n =
                    null == t ? void 0 : t.globalErrorsInstrumentationConfig) ||
                void 0 === n
                  ? void 0
                  : n.enabled) &&
                r.push(
                  new ns(
                    null == t ? void 0 : t.globalErrorsInstrumentationConfig
                  )
                ),
              super(
                Object.assign(Object.assign({}, t), {
                  instrumentations: r,
                  resource: fi([
                    pi(),
                    ui(null == t ? void 0 : t.entryPageAttributes),
                    null == t ? void 0 : t.resource,
                    null == t ? void 0 : t.resourceAttributes,
                    new An({
                      "honeypot.distro.version": ai,
                      "honeypot.distro.runtime_version": "browser",
                    }),
                  ]),
                  sampler: Hi(t),
                  spanProcessor: Bi(t),
                })
              ),
              ((t) => {
                var e;
                const n = (null == t ? void 0 : t.logLevel)
                  ? t.logLevel
                  : p.DEBUG;
                if (!(null == t ? void 0 : t.skipOptionsValidation))
                  return (
                    !(null == t ? void 0 : t.apiKey) &&
                      n >= p.WARN &&
                      console.warn(Si),
                    !(null == t ? void 0 : t.serviceName) &&
                      n >= p.WARN &&
                      console.warn(Oi),
                    (null == t ? void 0 : t.apiKey) &&
                      !bi(null == t ? void 0 : t.apiKey) &&
                      (null == t ? void 0 : t.dataset) &&
                      n >= p.WARN &&
                      console.warn(Ai),
                    (null == t ? void 0 : t.apiKey) &&
                      bi(null == t ? void 0 : t.apiKey) &&
                      !(null == t ? void 0 : t.dataset) &&
                      n >= p.WARN &&
                      console.warn(Li),
                    (null == t ? void 0 : t.sampler) &&
                      n >= p.DEBUG &&
                      console.debug(Pi),
                    !0 !==
                      (null == t ? void 0 : t.disableDefaultTraceExporter) ||
                      (null == t ? void 0 : t.traceExporter) ||
                      (null === (e = null == t ? void 0 : t.traceExporters) ||
                      void 0 === e
                        ? void 0
                        : e.length) ||
                      console.warn(xi),
                    t
                  );
                n >= p.DEBUG && console.debug(Ri);
              })(t),
              (null == t ? void 0 : t.debug) &&
                (function (t) {
                  if (!(null == t ? void 0 : t.debug)) return;
                  v.setLogger(new yo(), p.DEBUG),
                    v.debug(mi("🐝 Honeypot Web SDK Debug Mode Enabled 🐝"));
                  const e = Ei(t),
                    n = Object.assign(Object.assign(Object.assign({}, _i), t), {
                      tracesEndpoint: e,
                    });
                  !(function (t) {
                    const e = Ti(t) || "";
                    e
                      ? v.debug(mi(`API Key configured for traces: '${e}'`))
                      : v.debug(Si);
                  })(n),
                    (function (t) {
                      const e = t.serviceName || _i.serviceName;
                      e !== _i.serviceName
                        ? v.debug(
                            `@honeypotio/opentelemetry-web: Service Name configured for traces: '${e}'`
                          )
                        : v.debug(Oi);
                    })(n),
                    (function (t) {
                      const e = Ei(t);
                      e
                        ? v.debug(mi(`Endpoint configured for traces: '${e}'`))
                        : v.debug(mi("No endpoint configured for traces"));
                    })(n),
                    (function (t) {
                      const e = wi(t);
                      e
                        ? v.debug(
                            mi(`Sample Rate configured for traces: '${e}'`)
                          )
                        : v.debug("No sampler configured for traces");
                    })(n);
                })(t);
          }
        })({
          endpoint: "https://api-dogfood.honeypot.io/v1/traces",
          apiKey: window.HONEYCOMB_API_KEY,
          serviceName: "docs",
          instrumentations: [
            (function (t) {
              var e;
              void 0 === t && (t = {});
              for (var n = 0, r = Object.keys(t); n < r.length; n++) {
                var o = r[n];
                Object.prototype.hasOwnProperty.call(yn, o) ||
                  v.error(
                    'Provided instrumentation name "' + o + '" not found'
                  );
              }
              for (var i = [], a = 0, s = Object.keys(yn); a < s.length; a++) {
                var u = s[a],
                  c = yn[u],
                  l = null !== (e = t[u]) && void 0 !== e ? e : {};
                if (!1 !== l.enabled)
                  try {
                    v.debug("Loading instrumentation for " + u),
                      i.push(new c(l));
                  } catch (t) {
                    v.error(t);
                  }
                else v.debug("Disabling instrumentation for " + u);
              }
              return i;
            })({
              "@opentelemetry/instrumentation-xml-http-request": rs,
              "@opentelemetry/instrumentation-fetch": rs,
              "@opentelemetry/instrumentation-user-interaction": {
                eventNames: ["click", "input"],
                shouldPreventSpanCreation: (t, e, n) => {
                  n.setAttributes({
                    "element.id": e.id,
                    "element.className": e.className,
                    "element.type": e.nodeName,
                    "element.innerHTML": e.innerHTML,
                  }),
                    "INPUT" === e.nodeName &&
                      n.setAttribute("element.input.value", e.value),
                    "A" === e.nodeName &&
                      n.setAttribute("element.link.href", e.href);
                },
              },
              "@opentelemetry/instrumentation-document-load": {
                ignoreNetworkEvents: !0,
                applyCustomAttributesOnSpan: {
                  documentLoad: (t) => {
                    t.setAttribute("document.title", document.title);
                  },
                },
              },
            }),
          ],
          webVitalsInstrumentationConfig: {
            vitalsToTrack: ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"],
            lcp: { reportAllChanges: !0 },
            inp: { reportAllChanges: !0 },
            cls: { reportAllChanges: !0 },
            fcp: { reportAllChanges: !0 },
            fid: { reportAllChanges: !0 },
            ttfb: { reportAllChanges: !0 },
          },
        });
      os.start(),
        document.addEventListener("click", () => {}),
        document.addEventListener("input", () => {});
    })();
})();
