import { useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
  DrawerClose,
  DrawerDescription,
} from "@/components/ui/drawer";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { FolderData } from "@/data/mockData";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
interface MobileDrawerProps {
  folder: FolderData | null;
  isOpen: boolean;
  onClose: () => void;
}
export function MobileDrawer({ folder, isOpen, onClose }: MobileDrawerProps) {
  if (!folder) return null;
  const handleSelect = (categoryName: string, subfolderName: string) => {
    toast.success(`Selected "${categoryName}"`, {
      description: `From ${subfolderName} in "${folder.name}"`,
    });
    onClose();
  };
  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent className="glass-panel border-0">
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle className="flex items-center gap-2 text-xl font-bold text-foreground">
              <folder.icon className="w-6 h-6 text-violet-400" />
              {folder.name}
            </DrawerTitle>
            <DrawerDescription>Select a category to continue.</DrawerDescription>
          </DrawerHeader>
          <div className="p-4 max-h-[60vh] overflow-y-auto">
            <ul className="space-y-1">
              {folder.subfolders.map((subfolder) => (
                <li key={subfolder.id}>
                  <Collapsible>
                    <CollapsibleTrigger asChild>
                      <button className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-accent/80 active:bg-accent group">
                        <div className="flex items-center gap-3">
                          <subfolder.icon className="w-5 h-5 text-muted-foreground" />
                          <span className="font-semibold text-foreground">{subfolder.name}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-90" />
                      </button>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <ul className="space-y-1 pt-2">
                        {subfolder.categories.map((category) => (
                          <li key={category.id}>
                            <button
                              onClick={() => handleSelect(category.name, subfolder.name)}
                              className={cn(
                                "w-full text-left flex items-center gap-4 py-2 pl-10 pr-3 rounded-lg transition-colors duration-200",
                                "hover:bg-accent/80 active:bg-accent"
                              )}
                            >
                              <category.icon className="w-5 h-5 text-muted-foreground" />
                              <span className="flex-grow text-foreground font-medium">{category.name}</span>
                              <span className="text-sm text-muted-foreground">{category.fileCount}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </CollapsibleContent>
                  </Collapsible>
                </li>
              ))}
            </ul>
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}