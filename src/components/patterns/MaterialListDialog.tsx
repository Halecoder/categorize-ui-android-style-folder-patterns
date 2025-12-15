import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FolderData } from "@/data/mockData";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
interface MaterialListDialogProps {
  folder: FolderData | null;
  isOpen: boolean;
  onClose: () => void;
}
export function MaterialListDialog({ folder, isOpen, onClose }: MaterialListDialogProps) {
  if (!folder) return null;
  const handleSelect = (categoryName: string) => {
    toast.success(`Selected "${categoryName}"`, {
      description: `From folder "${folder.name}"`,
    });
    onClose();
  };
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] p-0 gap-0 glass-panel border-0">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle className="flex items-center gap-2 text-xl font-bold text-foreground">
            <folder.icon className="w-6 h-6 text-indigo-400" />
            {folder.name}
          </DialogTitle>
        </DialogHeader>
        <div className="px-2 max-h-[60vh] overflow-y-auto">
          <ul className="space-y-1">
            <AnimatePresence>
              {folder.categories.map((category, index) => (
                <motion.li
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="relative overflow-hidden"
                >
                  <button
                    onClick={() => handleSelect(category.name)}
                    className={cn(
                      "w-full text-left flex items-center gap-4 p-3 rounded-lg transition-colors duration-200",
                      "hover:bg-accent/80 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-background"
                    )}
                  >
                    <category.icon className="w-5 h-5 text-muted-foreground" />
                    <span className="flex-grow text-foreground font-medium">{category.name}</span>
                    <span className="text-sm text-muted-foreground">{category.fileCount}</span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
        <DialogFooter className="p-6 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}