"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BulkImport } from "./bulk-import";
import { SingleImport } from "./single-import";

export const ImportView = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-20">
      <Tabs defaultValue="import" className="max-w-4xl  w-full">
        <TabsList>
          <TabsTrigger value="import">Import</TabsTrigger>
          <TabsTrigger value="bulkImport">Bulk Import</TabsTrigger>
        </TabsList>
        <TabsContent value="import">
          <SingleImport />
        </TabsContent>
        <TabsContent value="bulkImport">
          <BulkImport />
        </TabsContent>
      </Tabs>
    </div>
  );
};
