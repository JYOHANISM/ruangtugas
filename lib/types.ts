export type Priority = "low" | "medium" | "high";
export type TaskStatus = "pending" | "in_progress" | "completed";
export interface Task { id:string; user_id:string; title:string; description:string|null; course_name:string; lecturer_name:string|null; deadline:string; priority:Priority; status:TaskStatus; created_at:string; updated_at:string }
