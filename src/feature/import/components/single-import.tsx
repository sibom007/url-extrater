import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTRPC } from "@/trpc/client";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

export const SingleImport = () => {
  const [input, setInput] = useState("");
  const trpc = useTRPC();

  const { mutate, isPending } = useMutation(
    trpc.import.imports.mutationOptions({
      onSuccess: (data) => {
        if (data?.id) {
          toast.success("Import successful");
          setInput(""); // clear input after success
        } else {
          toast.error("Import failed");
        }
      },
      onError: (err) => {
        toast.error(err.message || "Something went wrong");
      },
    }),
  );

  // ---------- Handlers ----------
  const handleSubmit = () => {
    const trimmed = input.trim();

    if (!trimmed) {
      toast.warning("Please enter a URL");
      return;
    }

    try {
      new URL(trimmed); // basic validation
    } catch {
      toast.warning("Invalid URL format");
      return;
    }

    mutate({ url: trimmed });
  };

  // ---------- UI ----------
  return (
    <Card>
      <CardHeader>
        <CardTitle>Import</CardTitle>
        <CardDescription>Enter a URL to import article content</CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="https://example.com"
          disabled={isPending}
        />

        <Button
          onClick={handleSubmit}
          isLoading={isPending}
          disabled={isPending || !input.trim()}
          className="w-full">
          Import
        </Button>
      </CardContent>
    </Card>
  );
};
