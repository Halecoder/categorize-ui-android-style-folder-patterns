import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";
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
  const handleSelect = (categoryName: string, subfolderName: string) => {
    toast.success(`Selected "${categoryName}"`, {
      description: `From ${subfolderName} in "${folder.name}"`,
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
          <DialogDescription>
            Navigate the nested categories below. Select a category to continue.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] px-4">
          <Accordion type="single" collapsible className="w-full">
            {folder.subfolders.map((subfolder) => (
              <AccordionItem value={subfolder.id} key={subfolder.id}>
                <AccordionTrigger className="hover:no-underline px-2 rounded-lg hover:bg-accent/80">
                  <div className="flex items-center gap-3">
                    <subfolder.icon className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium text-foreground">{subfolder.name}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-1 pt-2">
                    <AnimatePresence>
                      {subfolder.categories.map((category, index) => (
                        <motion.li
                          key={category.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="relative overflow-hidden"
                        >
                          <button
                            onClick={() => handleSelect(category.name, subfolder.name)}
                            className={cn(
                              "w-full text-left flex items-center gap-4 py-2 pl-10 pr-3 rounded-lg transition-colors duration-200",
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
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollArea>
        <DialogFooter className="p-6 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}