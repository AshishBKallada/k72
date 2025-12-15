#!/bin/bash

cd "$(dirname "$0")/src/assets"

download_image() {
  local filename=$1
  local url=$2
  echo "Downloading $filename..."
  if curl -L -f -o "$filename" "$url" --retry 2 --max-time 30 2>/dev/null; then
    echo "✓ Downloaded $filename"
    return 0
  else
    echo "✗ Failed to download $filename"
    return 1
  fi
}

download_image "IA_Thumbnail.jpg" "https://k72.ca/images/caseStudies/IA/Thumbnails/IA_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "JC_Thumbnail.jpg" "https://k72.ca/images/caseStudies/JC/Thumbnails/JC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "WIDESCAPE_Thumbnail.jpg" "https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
download_image "OKA_Thumbnail.jpg" "https://k72.ca/images/caseStudies/OKA/Thumbnails/OKA_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "OPTO_Thumbnail.jpg" "https://k72.ca/images/caseStudies/OPTO/Thumbnails/OPTO_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "COUP_Thumbnail.jpg" "https://k72.ca/images/caseStudies/COUP/Thumbnails/COUP_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "SHELTON_Thumbnail.jpg" "https://k72.ca/images/caseStudies/SHELTON/Thumbnails/SHELTON_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "BEST_Thumbnail.jpg" "https://k72.ca/images/caseStudies/BEST/Thumbnails/BEST_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "ATABLE_Thumbnail.jpg" "https://k72.ca/images/caseStudies/ATABLE/Thumbnails/ATABLE_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "SOLLIO_Thumbnail.jpg" "https://k72.ca/images/caseStudies/SOLLIO/Thumbnails/SOLLIO_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "LAMAJEURE_Thumbnail.jpg" "https://k72.ca/images/caseStudies/LAMAJEURE/Thumbnails/LAMAJEURE_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "SYNESTHESIE_Thumbnail.jpg" "https://k72.ca/images/caseStudies/SYNESTHESIE/Thumbnails/SYNESTHESIE_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "100TEMPS_Thumbnail.jpg" "https://k72.ca/images/caseStudies/100TEMPS/Thumbnails/100TEMPS_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "CRISIS24_Thumbnail.jpg" "https://k72.ca/images/caseStudies/CRISIS24/Thumbnails/CRISIS24_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "ONVOUSVOIT_Thumbnail.jpg" "https://k72.ca/images/caseStudies/ONVOUSVOIT/Thumbnails/ONVOUSVOIT_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "OUVERT_Thumbnail.jpg" "https://k72.ca/images/caseStudies/OUVERT/Thumbnails/OUVERT_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"
download_image "FRUITE_Thumbnail.jpg" "https://k72.ca/images/caseStudies/FRUITE/Thumbnails/FRUITE_SiteK72_Thumbnail_640x290.jpg?w=640&h=290"

echo "Download complete!"
