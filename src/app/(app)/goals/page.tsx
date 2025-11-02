
import { TaskManager } from "@/components/goals/task-manager";

export default function GoalsPage() {
  return (
    <div className="flex flex-col items-center justify-start w-full">
       <div className="w-full max-w-4xl">
        <TaskManager />
      </div>
    </div>
  );
}
