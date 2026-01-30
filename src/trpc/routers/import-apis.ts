import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../init";
import { firecrawl } from "@/lib/firecrawl";
import { db } from "@/lib/prisma";

interface JsonData {
  title?: string;
  author?: string;
  publish_date?: string;
  tags?: string[];
}

export const ImportRouter = createTRPCRouter({
  imports: protectedProcedure
    .input(z.object({ url: z.string() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const result = await firecrawl.scrape(input.url, {
          formats: [
            {
              type: "json",
              prompt:
                "Extract the title, author name, publish date, and tags/categories from this article.",
            },
            "markdown",
          ],
          onlyMainContent: true,
        });

        const json = result.json as JsonData | undefined;

        // Extract fields safely
        const title = json?.title ?? result.metadata?.title ?? null;

        const tags = Array.isArray(json?.tags) ? json.tags : [];

        // Publish date parsing
        const publishDateString =
          json?.publish_date ??
          result.metadata?.publishedAt ??
          result.metadata?.["article:published_time"] ??
          null;

        let publishedAt: Date | null = null;
        if (publishDateString) {
          const parsed = new Date(publishDateString as string);

          if (!isNaN(parsed.getTime())) {
            publishedAt = parsed;
          } else {
            console.warn(
              "Warning: publish date could not be parsed:",
              publishDateString,
            );
          }
        }

        // Save to database
        const item = await db.contentItem.create({
          data: {
            title,
            content: result.markdown ?? "",
            ogImage: result.metadata?.ogImage ?? null,
            author:
              typeof json?.author === "string"
                ? json.author
                : typeof result.metadata?.author === "string"
                  ? result.metadata.author
                  : null,
            publishedAt,
            userId: ctx.user.id,
            tags,
            url: result.metadata?.url ?? input.url,
          },
        });

        return item;
      } catch (error: unknown) {
        // Log helpful debug info
        if (error instanceof Error) {
          throw new Error(`Import failed: ${error.message}`);
        }

        throw new Error("Import failed due to an unknown error.");
      }
    }),

  getUrls: protectedProcedure
    .input(z.object({ url: z.string() }))
    .mutation(async ({ input }) => {
      try {
        const mapResult = await firecrawl.map(input.url, {
          includeSubdomains: false,
          limit: 10,
        });

        // Firecrawl map typically returns discovered links
        const urls = Array.isArray(mapResult?.links) ? mapResult.links : [];

        return urls;
      } catch (error: unknown) {
        if (error instanceof Error) {
          throw new Error(`URL mapping failed: ${error.message}`);
        }
        throw new Error("URL mapping failed due to an unknown error.");
      }
    }),

  bulkImports: protectedProcedure
    .input(z.object({ urls: z.array(z.string()) }))
    .mutation(async ({ input, ctx }) => {
      try {
        const results = await Promise.all(
          input.urls.map(async (url) => {
            const result = await firecrawl.scrape(url, {
              formats: [
                {
                  type: "json",
                  prompt:
                    "Extract the title, author name, publish date, and tags/categories from this article.",
                },
                "markdown",
              ],
              onlyMainContent: true,
            });

            const json = result.json as JsonData | undefined;

            const title = json?.title ?? result.metadata?.title ?? null;

            const tags = Array.isArray(json?.tags) ? json.tags : [];

            const publishDateString =
              json?.publish_date ??
              result.metadata?.publishedAt ??
              result.metadata?.["article:published_time"] ??
              null;

            let publishedAt: Date | null = null;
            if (publishDateString) {
              const parsed = new Date(publishDateString as string);
              if (!isNaN(parsed.getTime())) {
                publishedAt = parsed;
              }
            }

            const items = await db.contentItem.create({
              data: {
                url: result.metadata?.url ?? url,
                title,
                content: result.markdown ?? "",
                ogImage: result.metadata?.ogImage ?? null,
                author:
                  typeof json?.author === "string"
                    ? json.author
                    : typeof result.metadata?.author === "string"
                      ? result.metadata.author
                      : null,
                publishedAt,
                tags,
                userId: ctx.user.id,
              },
            });

            return items;
          }),
        );

        return results;
      } catch (error: unknown) {
        if (error instanceof Error) {
          throw new Error(`Import failed: ${error.message}`);
        }
        throw new Error("Import failed due to an unknown error.");
      }
    }),

  getItems: protectedProcedure.query(async ({ ctx }) => {
    const res = await db.contentItem.findMany({
      where: {
        userId: ctx.user.id,
      },
    });
    return res;
  }),
});
