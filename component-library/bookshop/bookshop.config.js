const fs = require("fs");
module.exports = {
engines: {
    "@bookshop/hugo-engine": {
        extraFiles: {
            "layouts/shortcodes/link.html": fs.readFileSync("layouts/shortcodes/link.html", { encoding: "utf8" }),
          }
    }
}
}