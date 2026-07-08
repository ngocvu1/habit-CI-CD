import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class GlobalHttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    if (exception instanceof HttpException) {
      const res = exception.getResponse();
      const body =
        typeof res === 'string'
          ? { statusCode: status, message: res }
          : { statusCode: status, ...(res as Record<string, unknown>) };
      response.status(status).json({
        timestamp: new Date().toISOString(),
        path: request.url,
        traceId: request.headers['x-request-id'] || undefined,
        ...body,
      });
      return;
    }

    response.status(status).json({
      success: false,
      statusCode: status,
      message: (exception as Error)?.message || 'Internal Server Error',
      timestamp: new Date().toISOString(),
      path: request.url,
      traceId: request.headers['x-request-id'] || undefined,
    });
  }
}
