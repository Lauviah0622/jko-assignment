SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# load env
source $SCRIPT_DIR/load-env.sh


gcloud compute ssh --project="$GCP_PROJECT_ID" --zone="$GCP_ZONE" "$GCP_VM_NAME"

# Optional: add logic for connection failure
if [ $? -ne 0 ]; then
    echo "Connection failed. Please check your configuration and network settings."
fi