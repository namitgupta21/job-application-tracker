import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";
import api from "@/lib/api";
import JobCard from "@/components/ui/jobCard";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, Copy, Check } from "lucide-react"; // For loading and copy buttons
import { Button } from "@/components/ui/button";
import { Plus, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const COLUMNS = ["Applied", "Phone Screen", "Interview", "Offer", "Rejected"];

export default function Dashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jdText, setJdText] = useState("");
  const [isParsing, setIsParsing] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null); // To store parsed data + suggestions

  // Automatically fetches your applications from the backend
  const { data: applications, isLoading } = useQuery({
    queryKey: ["applications"],
    queryFn: async () => {
      const res = await api.get("/applications");
      return res.data;
    },
  });
  const updateMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return api.put(`/applications/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
  });

  const handleParseJD = async () => {
    if (!jdText) return;
    setIsParsing(true);
    try {
      const response = await api.post("/ai/parse", { jdText });
      setAiResult(response.data); // This contains parsedData and suggestions
    } catch (error) {
      console.error("Parsing failed", error);
    } finally {
      setIsParsing(false);
    }
  };

  // Mutation to save the finalized application to MongoDB [cite: 12, 42]
  const saveMutation = useMutation({
    mutationFn: async (newApp: any) => {
      return api.post("/applications", newApp);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["applications"] });
      setIsModalOpen(false);
      setJdText("");
      setAiResult(null);
      toast.success("Application added successfully!");
    },
  });

  const onDragEnd = (result: any) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return;

    // Trigger the update
    updateMutation.mutate({ id: draggableId, status: destination.droppableId });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Job Tracker
        </h1>
        <div className="flex gap-3">
          {/* --- START OF AI MODAL --- */}
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus size={18} /> Add Application
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Application with AI</DialogTitle>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Paste Job Description</Label>
                  <Textarea
                    placeholder="Paste the full job post here..."
                    className="h-48" // Slightly taller for better vertical space
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                  />
                </div>

                <Button
                  onClick={handleParseJD}
                  disabled={isParsing || !jdText}
                  className="w-full"
                >
                  {isParsing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Parsing
                      with Gemini...
                    </>
                  ) : (
                    "Parse with AI"
                  )}
                </Button>

                {/* Show Results after AI Parsing */}
                {aiResult && (
                  <div className="mt-6 space-y-6 border-t pt-6 animate-in fade-in duration-500">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs text-slate-500 uppercase">
                          Company
                        </Label>
                        <p className="font-bold">
                          {aiResult.parsedData?.companyName}
                        </p>
                      </div>
                      <div>
                        <Label className="text-xs text-slate-500 uppercase">
                          Role
                        </Label>
                        <p className="font-bold">{aiResult.parsedData?.role}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">
                        Tailored Resume Suggestions
                      </Label>
                      <div className="space-y-2">
                        {(() => {
                          // FIX: Ensure suggestions is a clean array even if AI returns a JSON string
                          let rawData = aiResult.suggestions;
                          let cleanSuggestions: string[] = [];

                          try {
                            if (typeof rawData === "string") {
                              // If it's a string, parse it
                              cleanSuggestions = JSON.parse(
                                rawData.replace(/```json|```/g, ""),
                              );
                            } else if (Array.isArray(rawData)) {
                              // If it's an array but the first item is a stringified array
                              if (
                                typeof rawData[0] === "string" &&
                                rawData[0].startsWith("[")
                              ) {
                                cleanSuggestions = JSON.parse(rawData[0]);
                              } else {
                                cleanSuggestions = rawData;
                              }
                            }
                          } catch (e) {
                            // Fallback if parsing fails
                            cleanSuggestions = Array.isArray(rawData)
                              ? rawData
                              : [String(rawData)];
                          }

                          return cleanSuggestions.length > 0 ? (
                            cleanSuggestions.map((point: string, i: number) => (
                              <div
                                key={i}
                                className="flex items-start justify-between bg-slate-50 p-3 rounded-lg border border-slate-100"
                              >
                                <p className="text-sm text-slate-700 leading-relaxed pr-4">
                                  {point}
                                </p>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 shrink-0"
                                  onClick={() =>
                                    navigator.clipboard.writeText(point)
                                  }
                                >
                                  <Copy size={14} />
                                </Button>
                              </div>
                            ))
                          ) : (
                            <p className="text-sm text-slate-500 italic">
                              No suggestions available
                            </p>
                          );
                        })()}
                      </div>
                    </div>

                    <Button
                      className="w-full bg-green-600 hover:bg-green-700"
                      onClick={() =>
                        saveMutation.mutate({
                          company: aiResult.parsedData?.companyName,
                          role: aiResult.parsedData?.role,
                          status: "Applied",
                          notes: "AI Parsed Application",
                        })
                      }
                    >
                      Confirm & Save to Applied
                    </Button>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
          {/* --- END OF AI MODAL --- */}

          <Button
            variant="outline"
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
            className="gap-2 text-red-600"
          >
            <LogOut size={18} /> Logout
          </Button>
        </div>
      </div>

      {/* Kanban Board Container - Switched from flex to grid */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 h-[calc(100vh-160px)]">
          {COLUMNS.map((column) => (
            <div
              key={column}
              className="bg-slate-100/50 rounded-xl border border-slate-200 p-4 flex flex-col min-w-0"
            >
              <div className="flex justify-between items-center mb-4 px-2">
                <h2 className="font-bold text-slate-700 truncate">{column}</h2>
                <span className="bg-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full shrink-0">
                  {applications?.filter((app: any) => app.status === column)
                    .length || 0}
                </span>
              </div>

              <Droppable droppableId={column}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="flex-1 space-y-3 overflow-y-auto min-h-[100px] custom-scrollbar"
                  >
                    {applications
                      ?.filter((app: any) => app.status === column)
                      .map((app: any, index: number) => (
                        <JobCard
                          key={app._id}
                          application={app}
                          index={index}
                        />
                      ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
