// helpers/handlerFactory.ts
import { Request, Response, NextFunction } from 'express';

export function createHandler<T>(
  Controller: new () => T,       // controller class
  method: keyof T               // 方法名
) {
  return (req: Request, res: Response, next: NextFunction) => {
    const instance = new Controller();      // 每個 request 新建
    const fn = instance[method];            // 取出 method
    if (typeof fn !== 'function') {
      return next(new Error(`${String(method)} is not a function`));
    }
    return (fn as Function).call(instance, req, res, next); // 綁定 this
  };
}