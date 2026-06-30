import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: () => void) {
    const { method, originalUrl } = req;

    res.on('finish', () => {

      console.log(`${method}${originalUrl}`)
    })
    next();
  }
}
