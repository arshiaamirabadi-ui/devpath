#!/usr/bin/env bash
set -euo pipefail

revision=$(git rev-parse HEAD)
image="studioflow:$revision"
bundle="release-$revision"
mkdir "$bundle"

docker build --file Dockerfile.release --build-arg "SOURCE_COMMIT=$revision" -t "$image" .
docker run --rm "$image" python -c 'from app import live; assert live()["status"] == "alive"'
# An incorrect runtime selector must not change the embedded revision.
wrong="0000000000000000000000000000000000000000"
docker run --rm -e "RELEASE_ID=$wrong" "$image" python verify_release.py "$revision" --embedded
if docker run --rm -e "RELEASE_ID=$wrong" "$image" python verify_release.py "$wrong" --embedded; then
  echo 'Unexpectedly accepted an incorrect revision' >&2
  exit 1
fi
docker save --output "$bundle/studioflow-image.tar" "$image"
printf '%s\n' "$revision" > "$bundle/release-id.txt"
cp compose.yaml compose.remote.yaml studioflow.remote.conf seed_demo.sql verify_release.py "$bundle"
(cd "$bundle" && sha256sum studioflow-image.tar release-id.txt compose.yaml compose.remote.yaml studioflow.remote.conf seed_demo.sql verify_release.py > SHA256SUMS)
