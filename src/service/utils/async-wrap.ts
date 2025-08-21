import type { Request, Response, NextFunction } from 'express';

const asyncWrap = (fn: (fnReq: Request, fnRes: Response, fnNext: NextFunction) => Promise<any>) => (req: Request, res: Response, next: NextFunction) => {
  const promise = fn(req, res, next)
  return Promise.resolve(promise).catch(next)
}

export default asyncWrap;
