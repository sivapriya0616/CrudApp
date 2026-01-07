declare module 'aws-serverless-express' {
  import { APIGatewayProxyEvent, Context } from 'aws-lambda';
  import { Application } from 'express';

  export function createServer(app: Application): any;
  export function proxy(server: any, event: APIGatewayProxyEvent, context: Context, resolutionMode: string): { promise: Promise<any> };
}
