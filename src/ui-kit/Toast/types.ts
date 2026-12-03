export interface ToastMessage {
  readonly id: number;
  readonly kind: "success" | "error";
  readonly message: string;
}

export interface ToastProps {
  notice: ToastMessage | null;
}
