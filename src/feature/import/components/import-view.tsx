"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTRPC } from "@/trpc/client";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

export const ImportView = () => {
  const [input, setInput] = useState("");
  const trpc = useTRPC();
  const { mutate, isPending } = useMutation(
    trpc.import.create.mutationOptions({
      onSuccess: (data) => {
        console.log("Created:", data);
      },
      onError: (err) => {
        console.error("Error:", err.message);
      },
    }),
  );
  const handleSubmit = () => {
    if (input === "") {
      return;
    }
    mutate({
      url: input,
    });
  };
  return (
    <div className="flex items-center justify-center">
      <Tabs defaultValue="import" className="max-w-4xl  w-full">
        <TabsList>
          <TabsTrigger value="import">Import</TabsTrigger>
          <TabsTrigger value="bulkImport">Bulk Import</TabsTrigger>
        </TabsList>
        <TabsContent value="import">
          <Card>
            <CardHeader>
              <CardTitle>Import</CardTitle>
              <CardDescription>
                Give Url to get the short contant of this Blog or anythink
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              <Input
                onChange={(e) => setInput(e.target.value)}
                value={input}
                placeholder="https://chatgpt.com/"
              />
              <Button
                isLoading={isPending}
                disabled={isPending}
                className="w-full"
                onClick={handleSubmit}>
                Import
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="bulkImport">
          <Card>
            <CardHeader>
              <CardTitle>Analytics</CardTitle>
              <CardDescription>
                Track performance and user engagement metrics. Monitor trends
                and identify growth opportunities.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Page views are up 25% compared to last month.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
