FROM public.ecr.aws/lambda/nodejs:18

ARG FUNCTION_DIR="/var/task"
WORKDIR ${FUNCTION_DIR}

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build
RUN npm prune --production

CMD ["build/lambda.handler"]
