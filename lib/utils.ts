import type { Priority, TaskStatus } from "./types";
export const statusLabel: Record<TaskStatus,string>={pending:"Belum dikerjakan",in_progress:"Sedang dikerjakan",completed:"Selesai"};
export const priorityLabel: Record<Priority,string>={low:"Rendah",medium:"Sedang",high:"Tinggi"};
export function formatDate(value:string){return new Intl.DateTimeFormat("id-ID",{dateStyle:"medium",timeStyle:"short"}).format(new Date(value))}
export function isDueSoon(deadline:string){const delta=new Date(deadline).getTime()-Date.now();return delta>=0&&delta<=3*86400000}
