import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../init";
import { firecrawl } from "@/lib/firecrawl";

export const ImportRouter = createTRPCRouter({
  create: protectedProcedure
    .input(z.object({ url: z.string() }))
    .mutation(async ({ input }) => {
      const scrapeResponse = await firecrawl.scrape(input.url, {
        formats: ["markdown"],
      });
      console.log("🚀 ~ scrapeResponse:", scrapeResponse);
    }),
});
