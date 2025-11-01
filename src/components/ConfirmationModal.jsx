import { X, AlertTriangle } from "lucide-react";

const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  item,
  title,
  message,
}) => {
  if (!isOpen || !item) return null;

  const handleConfirm = () => {
    onConfirm(item.id); // Assuming we only need the ID for deletion
    onClose();
  };

  return (
    // Overlay
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 transition-opacity duration-300">
      {/* Modal Container */}
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center space-x-3 p-4 border-b border-gray-200 bg-red-50 rounded-t-xl">
          <AlertTriangle size={24} className="text-red-600" />
          <h3 className="text-lg font-semibold text-red-800">{title}</h3>
          <button
            onClick={onClose}
            className="ml-auto text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <p className="text-gray-700">
            {message} <strong className="text-red-600">{item.name}</strong>?
          </p>
          <p className="text-sm text-gray-500">This action cannot be undone.</p>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end space-x-3 p-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-white border rounded-md hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
          >
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
