import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FolderData } from "@/data/mockData";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
interface ModernGridDialogProps {
  folder: FolderData | null;
  isOpen: boolean;
  onClose: () => void;
}
export function ModernGridDialog({ folder, isOpen, onClose }: ModernGridDialogProps) {
  if (!folder) return null;
  const handleSelect = (categoryName: string) => {
    toast.success(`Selected "${categoryName}"`, {
      description: `From folder "${folder.name}"`,
    });
    onClose();
  };
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl p-0 gap-0 glass-panel border-0">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle className="flex items-center gap-3 text-2xl font-bold text-foreground">
            <folder.icon className="w-7 h-7 text-purple-400" />
            {folder.name}
          </DialogTitle>
          <DialogDescription>Select a category to continue.</DialogDescription>
        </DialogHeader>
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <AnimatePresence>
              {folder.categories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card
                    onClick={() => handleSelect(category.name)}
                    className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-purple-500/50 focus-within:ring-2 focus-within:ring-purple-500 focus-within:ring-offset-2 focus-within:ring-offset-background"
                  >
                    <CardContent className="p-4 flex flex-col items-center justify-center text-center aspect-square">
                      <category.icon className="w-10 h-10 mb-3 text-muted-foreground transition-colors group-hover:text-purple-500" />
                      <p className="font-semibold text-sm text-foreground">{category.name}</p>
                      <p className="text-xs text-muted-foreground">{category.fileCount} items</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <DialogFooter className="p-6 pt-4 bg-black/5 dark:bg-white/5">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}