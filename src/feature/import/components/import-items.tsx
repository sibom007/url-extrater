import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ImportItemsCard } from "./import-items-card";

export function ImportItems() {
  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.import.getItems.queryOptions());
  if (!data || data.length === 0) {
    return (
      <Empty className="mt-8">
        <EmptyHeader>
          <EmptyTitle>No Items Found</EmptyTitle>
          <EmptyDescription>
            No imported content yet. Try adding a URL above.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button onClick={() => window.location.reload()}>Refresh</Button>
        </EmptyContent>
      </Empty>
    );
  }

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-sidebar">
      {data.map((item) => (
        <ImportItemsCard key={item.id} item={item} />
      ))}
    </div>
  );
}
