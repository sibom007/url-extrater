"use client";

import React from "react";
import { format } from "date-fns";
import Image from "next/image";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { ContentItem } from "@/generated/prisma/client";

export function ImportItemsCard({ item }: { item: ContentItem }) {
  return (
    <Card className="max-w-2xl mx-auto my-6">
      <CardHeader>
        {item.ogImage && (
          <div className="w-full h-48 relative rounded-lg overflow-hidden mb-4">
            <Image
              src={item.ogImage}
              alt={item.title ?? "Article image"}
              width={40}
              height={40}
              className="object-cover w-full"
            />
          </div>
        )}

        <CardTitle className="text-2xl font-semibold">{item.title}</CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          By {item.author ?? "Unknown author"} •{" "}
          {item.publishedAt
            ? format(new Date(item.publishedAt), "PPP")
            : "No publish date"}
        </CardDescription>
      </CardHeader>

      {item.tags?.length > 0 && (
        <CardFooter className="flex flex-wrap gap-2 pt-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-700">
              {tag}
            </span>
          ))}
        </CardFooter>
      )}
    </Card>
  );
}
