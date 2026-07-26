"use client";import{useEffect}from"react";import{usePathname,useRouter,useSearchParams}from"next/navigation";import{toast}from"sonner";
const messages:Record<string,string>={created:"Tugas berhasil ditambahkan.",updated:"Tugas berhasil diperbarui.",deleted:"Tugas berhasil dihapus."};
export function NoticeToast(){const params=useSearchParams(),path=usePathname(),router=useRouter();useEffect(()=>{const notice=params.get("notice");if(!notice||!messages[notice])return;toast.success(messages[notice]);router.replace(path,{scroll:false})},[params,path,router]);return null}
