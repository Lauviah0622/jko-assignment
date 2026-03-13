SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# load env
source $SCRIPT_DIR/load-env.sh


gcloud compute ssh $GCP_VM_NAME \
 --zone=$GCP_ZONE \
 -- -N -L 5433:localhost:5432
