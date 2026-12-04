#!/bin/sh
# Downloads the two self-hosted font files (latin subset, variable weight) into site/assets/fonts/. Run once; the fonts are committed.
cd "$(dirname "$0")/../site/assets/fonts"
curl -sSL -o BricolageGrotesque.woff2 "https://fonts.gstatic.com/s/bricolagegrotesque/v9/3y9K6as8bTXq_nANBjzKo3IeZx8z6up5BeSl9D4dj_x9PpZBMlGIInHWVyNJ.woff2"
curl -sSL -o DMSans.woff2 "https://fonts.gstatic.com/s/dmsans/v17/rP2Hp2ywxg089UriCZOIHTWEBlw.woff2"
ls -la *.woff2
