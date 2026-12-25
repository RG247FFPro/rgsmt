import { createServerFn } from "@tanstack/react-start";

import { requestSchema } from "./request-schema";
import { saveRequest } from "./requests.server";

export const submitRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => requestSchema.parse(data))
  .handler(async ({ data }) => saveRequest(data));
