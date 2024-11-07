import { HttpError } from "@utils/http_error";
import { getSchemaForObject } from "@utils/schema_map";
import type { NextFunction, Request, Response } from "express";
import { constants as HTTP_CONST } from "http2";
import { fromError } from "zod-validation-error";

export const validateBody = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data: unknown = req.body;
    const schema = getSchemaForObject(data);
    if (schema === null) {
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST, "Invalid request body");
    }
    const result: unknown = schema.parse(data);
    req.body = result;
    next();
  } catch (err) {
    let error = err;
    if (!(err instanceof HttpError)) {
      error = new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST, fromError(err).message);
    }
    next(error);
  }
};
