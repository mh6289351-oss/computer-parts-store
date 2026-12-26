"use client"
import { Toaster as SonnerToaster, toast as sonnerToast } from "sonner"

type ToastOptions = { description?: string; destructive?: boolean; action?: { label: string; onClick: () => void } }
export function Toaster() {
  return <SonnerToaster position="bottom-left" richColors />
}
export function toast(options: ToastOptions) {
  const { description, destructive, action } = options
  return (destructive ? sonnerToast.error : sonnerToast.success)(description || "", { action: action ? { label: action.label, onClick: action.onClick } : undefined })
}
export function useToast() { return toast }