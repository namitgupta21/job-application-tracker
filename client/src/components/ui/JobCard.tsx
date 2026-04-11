import { Draggable } from '@hello-pangea/dnd';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trash2, CalendarDays, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

interface JobCardProps {
  application: any;
  index: number;
}

export default function JobCard({ application, index }: JobCardProps) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async () => api.delete(`/applications/${application._id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });

  return (
    <Draggable draggableId={application._id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="mb-3"
        >
          <Card className="hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing border-slate-200">
            <CardContent className="p-4">
              {/* HEADER SECTION: Title + Delete Button */}
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-slate-900 leading-none mr-2">
                  {application.role}
                </h3>
                {/* --- THIS IS THE NEW DELETE BUTTON --- */}
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-slate-400 hover:text-red-600 hover:bg-red-50 -mt-1 -mr-2"
                  onClick={() => {
                    if (window.confirm("Are you sure you want to delete this application?")) {
                      deleteMutation.mutate();
                    }
                  }}
                >
                  <Trash2 size={14} />
                </Button>
                {/* -------------------------------------- */}
              </div>

              <div className="space-y-2">
                <div className="flex items-center text-sm text-slate-500 gap-2">
                  <Building2 size={14} />
                  <span>{application.company}</span>
                </div>

                <div className="flex items-center text-sm text-slate-400 gap-2">
                  <CalendarDays size={14} />
                  <span>{new Date(application.dateApplied).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mt-3 flex gap-2 flex-wrap">
                {application.salaryRange && (
                  <Badge variant="secondary" className="text-[10px] font-medium uppercase">
                    {application.salaryRange}
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </Draggable>
  );
}