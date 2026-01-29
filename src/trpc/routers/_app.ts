import { createTRPCRouter } from "../init";
import { ImportRouter } from "./import-apis";

export const appRouter = createTRPCRouter({
  import: ImportRouter,
});
// export type definition of API

export type AppRouter = typeof appRouter;
