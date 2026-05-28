"use client";

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  type?: "danger" | "info";
}

export default function LogOutModal({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Confirm",
  cancelText = "Cancel",
  type = "danger",
}: ConfirmModalProps) {
  if (!isOpen) return null;

  const accentColor =
    type === "danger"
      ? "bg-red-600 hover:bg-red-700 shadow-red-100"
      : "bg-blue-600 hover:bg-blue-700 shadow-blue-100";
  const iconColor =
    type === "danger" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600";

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity animate-modal-fade"
        onClick={onCancel}
      ></div>

      {/* Modal Card */}
      <div className="relative bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl transform transition-all animate-modal-pop">
        <div className="text-center">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">
            {title}
          </h3>
          <p className="text-sm text-gray-500 mt-2">{message}</p>
        </div>

        <div className="flex gap-3 mt-8">
          <button
            onClick={onCancel}
            className="flex-1 cursor-pointer px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 cursor-pointer px-4 py-2.5 rounded-xl ${accentColor} text-white text-sm font-semibold transition-all shadow-md active:scale-95`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
