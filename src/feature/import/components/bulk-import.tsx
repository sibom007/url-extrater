import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useTRPC } from "@/trpc/client";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

interface UrlsProps {
  title?: string;
  description?: string;
  category?: string | undefined;
  url: string;
}

export const BulkImport = () => {
  const [urls, setUrls] = useState<UrlsProps[]>([]);
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [input, setInput] = useState("");

  const trpc = useTRPC();

  // ---------- GET URLS ----------
  const { mutate: fetchUrls, isPending: fetchPending } = useMutation(
    trpc.import.getUrls.mutationOptions({
      onSuccess: (data) => {
        setUrls(data);
        setSelected({}); // reset selections on new fetch
      },
      onError: () => {
        toast.error("Failed to fetch URLs");
      },
    }),
  );

  // ---------- BULK IMPORT ----------
  const { mutate: bulkMutate, isPending: bulkPending } = useMutation(
    trpc.import.bulkImports.mutationOptions({
      onSuccess: () => {
        toast.success("Bulk import successful");
        setInput("");
        setUrls([]);
        setSelected({});
      },
      onError: () => {
        toast.error("Bulk import failed");
      },
    }),
  );

  // ---------- DERIVED STATE ----------
  const selectedUrls = urls
    .filter((item) => selected[item.url])
    .map((item) => item.url);

  const isAnyLoading = fetchPending || bulkPending;

  // ---------- HANDLERS ----------
  const handleSubmit = () => {
    if (!input.trim() || fetchPending) return;

    fetchUrls({ url: input.trim() });
  };

  const handleBulkImports = () => {
    if (selectedUrls.length === 0 || bulkPending) {
      toast.warning("Select at least one URL");
      return;
    }

    bulkMutate({ urls: selectedUrls });
  };

  const toggleSelect = (url: string) => {
    setSelected((prev) => ({
      ...prev,
      [url]: !prev[url],
    }));
  };

  // ---------- UI ----------
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bulk Imports</CardTitle>
        <CardDescription>Give URL to extract links from a page</CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="https://example.com"
          disabled={isAnyLoading}
        />

        <Button
          onClick={handleSubmit}
          isLoading={fetchPending}
          disabled={isAnyLoading || !input.trim()}
          className="w-full">
          Fetch URLs
        </Button>
      </CardContent>

      {/* URL LIST */}
      {urls.map((item) => {
        const isChecked = !!selected[item.url];

        return (
          <div
            key={item.url}
            onClick={() => {
              if (isAnyLoading) {
                return;
              }
              toggleSelect(item.url);
            }}
            className="cursor-pointer">
            <CardFooter className="border-b">
              <CardTitle className="text-sm line-clamp-1 w-8/12">
                {item.title || "Untitled"}
              </CardTitle>

              <CardContent className="line-clamp-1 w-10/12">
                {item.url}
              </CardContent>

              <Checkbox
                checked={isChecked}
                onCheckedChange={() => toggleSelect(item.url)}
              />
            </CardFooter>
          </div>
        );
      })}

      {/* BULK BUTTON */}
      {urls.length > 0 && (
        <Button
          onClick={handleBulkImports}
          isLoading={bulkPending}
          disabled={bulkPending || selectedUrls.length === 0}
          className="m-4">
          Import Selected ({selectedUrls.length})
        </Button>
      )}
    </Card>
  );
};
