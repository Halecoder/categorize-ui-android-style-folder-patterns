import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { FolderData } from "@/data/mockData";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
interface MobileDrawerProps {
  folder: FolderData | null;
  isOpen: boolean;
  onClose: () => void;
}
export function MobileDrawer({ folder, isOpen, onClose }: MobileDrawerProps) {
  if (!folder) return null;
  const handleSelect = (categoryName: string) => {
    toast.success(`Selected "${categoryName}"`, {
      description: `From folder "${folder.name}"`,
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
          </DrawerHeader>
          <div className="p-4 max-h-[60vh] overflow-y-auto">
            <ul className="space-y-1">
              {folder.categories.map((category) => (
                <li key={category.id}>
                  <button
                    onClick={() => handleSelect(category.name)}
                    className={cn(
                      "w-full text-left flex items-center gap-4 p-3 rounded-lg transition-colors duration-200",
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