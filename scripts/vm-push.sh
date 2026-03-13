SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# load env

source $SCRIPT_DIR/load-env.sh


gcloud compute scp --project=$GCP_PROJECT_ID --zone=$GCP_ZONE --recurse compose.yaml .env $GCP_VM_NAME:~/app
