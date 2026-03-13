SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# load env
source $SCRIPT_DIR/load-env.sh

echo "push image:  $DOCKER_IMAGE_BACKEND"

docker push $DOCKER_IMAGE_BACKEND