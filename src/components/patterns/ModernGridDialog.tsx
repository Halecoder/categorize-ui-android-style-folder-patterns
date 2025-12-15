import { useState } from "react";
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
import { FolderData, SubFolder } from "@/data/mockData";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
interface ModernGridDialogProps {
  folder: FolderData | null;
  isOpen: boolean;
  onClose: () => void;
}
export function ModernGridDialog({ folder, isOpen, onClose }: ModernGridDialogProps) {
  const [expandedSubfolder, setExpandedSubfolder] = useState<SubFolder | null>(null);
  if (!folder) return null;
  const handleSelect = (categoryName: string) => {
    toast.success(`Selected "${categoryName}"`, {
      description: `From ${expandedSubfolder?.name} in "${folder.name}"`,
    });
    onClose();
  };
  const handleClose = () => {
    setExpandedSubfolder(null);
    onClose();
  };
  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl p-0 gap-0 glass-panel border-0">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle className="flex items-center gap-3 text-2xl font-bold text-foreground">
            <folder.icon className="w-7 h-7 text-purple-400" />
            {folder.name}
          </DialogTitle>
          <DialogDescription>
            {expandedSubfolder ? `Select a category from ${expandedSubfolder.name}.` : "Select a subfolder to continue."}
          </DialogDescription>
        </DialogHeader>
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          <AnimatePresence mode="wait">
            {!expandedSubfolder ? (
              <motion.div
                key="subfolders"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 md:grid-cols-3 gap-4"
              >
                {folder.subfolders.map((subfolder, index) => (
                  <motion.div
                    key={subfolder.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card
                      onClick={() => setExpandedSubfolder(subfolder)}
                      className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-purple-500/50 focus-within:ring-2 focus-within:ring-purple-500 focus-within:ring-offset-2 focus-within:ring-offset-background"
                    >
                      <CardContent className="p-4 flex flex-col items-center justify-center text-center aspect-square">
                        <subfolder.icon className="w-12 h-12 mb-3 text-muted-foreground transition-colors group-hover:text-purple-500" />
                        <p className="font-semibold text-foreground">{subfolder.name}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="categories"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <Button variant="ghost" size="sm" className="mb-4" onClick={() => setExpandedSubfolder(null)}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to subfolders
                </Button>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {expandedSubfolder.categories.map((category, index) => (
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
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <DialogFooter className="p-6 pt-4 bg-black/5 dark:bg-white/5">
          <Button type="button" variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}