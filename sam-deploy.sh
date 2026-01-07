#!/bin/bash
# SAM deployment helper script

SAM_IMAGE="amazon/aws-sam-cli-build-image-python3.9"

# Run SAM deploy with proper volume mounts
docker run -it --rm \
  -v $(pwd):/var/task \
  -v ~/.aws:/root/.aws \
  -e AWS_DEFAULT_REGION=us-east-2 \
  $SAM_IMAGE \
  sam deploy \
    --stack-name crud-api-sam-stack \
    --region us-east-2 \
    --capabilities CAPABILITY_IAM \
    --resolve-image-repos \
    --parameter-overrides "MongoDBUsername=admin MongoDBPassword=123456 JWTSecret=your-super-secret-thushy-1234" \
    --no-confirm-changeset \
    --no-fail-on-empty-changeset
