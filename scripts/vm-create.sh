SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# load env
source $SCRIPT_DIR/load-env.sh

gcloud compute instances create $GCP_VM_NAME \
  --zone=$GCP_ZONE \
  --machine-type=e2-small \
  --image-family=debian-12 \
  --image-project=debian-cloud \
  --boot-disk-size=50GB \
  --network-tier=STANDARD \
  --address=$GCP_ADDRESS \
  --service-account=$GCP_SERVICE_ACCOUNT \
  --scopes=https://www.googleapis.com/auth/cloud-platform \
  --scopes=https://www.googleapis.com/auth/devstorage.read_only \
  --tags=http-server \
  --metadata-from-file startup-script="$SCRIPT_DIR/startup.sh"