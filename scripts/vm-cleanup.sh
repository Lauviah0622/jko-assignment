SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# load env
source $SCRIPT_DIR/load-env.sh

gcloud compute instances delete $GCP_VM_NAME --zone=$GCP_ZONE -q