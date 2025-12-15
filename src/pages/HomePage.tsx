import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutGrid, List, Smartphone, Folder as FolderIcon } from "lucide-react";
import { Toaster, toast } from "sonner";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MaterialListDialog } from "@/components/patterns/MaterialListDialog";
import { ModernGridDialog } from "@/components/patterns/ModernGridDialog";
import { MobileDrawer } from "@/components/patterns/MobileDrawer";
import { useIsMobile } from "@/hooks/use-mobile";
import { mockData, FolderData } from "@/data/mockData";
import { cn } from "@/lib/utils";
type DialogType = "list" | "grid" | "sheet" | null;
export function HomePage() {
  const [activeDialog, setActiveDialog] = useState<DialogType>(null);
  const [activeFolder, setActiveFolder] = useState<FolderData | null>(null);
  const isMobile = useIsMobile();
  const openDialog = (dialog: DialogType, folder: FolderData) => {
    setActiveFolder(folder);
    setActiveDialog(dialog);
  };
  const closeDialog = () => {
    setActiveDialog(null);
    setActiveFolder(null);
  };
  const patterns = [
    {
      type: "list" as DialogType,
      title: "Material List",
      description: "A clean, list-based view inspired by system settings.",
      icon: List,
      color: "text-indigo-400",
    },
    {
      type: "grid" as DialogType,
      title: "Visual Grid",
      description: "A card-based layout typical of modern file explorers.",
      icon: LayoutGrid,
      color: "text-purple-400",
    },
    {
      type: "sheet" as DialogType,
      title: "Modern Bottom Sheet",
      description: "A mobile-first drawer that slides up from the bottom.",
      icon: Smartphone,
      color: "text-violet-400",
    },
  ];
  return (
    <div className="min-h-screen bg-background text-foreground antialiased relative">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem] dark:bg-slate-950 dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#6366f133,transparent)]"></div>
      </div>
      <ThemeToggle className="fixed top-4 right-4" />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 md:py-24 lg:py-32 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-indigo-500 via-purple-500 to-violet-500"
          >
            Categorization UI Patterns
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground"
          >
            An interactive showcase of modern UI patterns for displaying categorized folder data, inspired by Android design styles.
          </motion.p>
        </div>
        <div className="space-y-12 pb-24">
          {mockData.map((folder, folderIndex) => (
            <motion.div
              key={folder.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + folderIndex * 0.1 }}
            >
              <Card className="bg-card/60 backdrop-blur-lg border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <FolderIcon className="w-7 h-7 text-amber-500" />
                    {folder.name}
                  </CardTitle>
                  <CardDescription>
                    Click a pattern below to see how its categories can be displayed.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {patterns.map((pattern) => (
                      <Button
                        key={pattern.type}
                        variant="outline"
                        className="h-auto p-4 text-left flex flex-col items-start justify-start gap-2 hover:bg-accent/80 hover:border-primary/50 transition-all duration-200"
                        onClick={() => openDialog(pattern.type, folder)}
                      >
                        <pattern.icon className={cn("w-6 h-6 mb-1", pattern.color)} />
                        <span className="font-semibold text-foreground">{pattern.title}</span>
                        <span className="text-sm text-muted-foreground text-pretty">{pattern.description}</span>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
      <footer className="text-center py-8 text-muted-foreground/80">
        <p>Built with ❤️ at Cloudflare</p>
      </footer>
      <MaterialListDialog
        isOpen={activeDialog === "list"}
        folder={activeFolder}
        onClose={closeDialog}
      />
      <ModernGridDialog
        isOpen={activeDialog === "grid"}
        folder={activeFolder}
        onClose={closeDialog}
      />
      <MobileDrawer
        isOpen={activeDialog === "sheet"}
        folder={activeFolder}
        onClose={closeDialog}
      />
      <Toaster richColors closeButton />
    </div>
  );
}