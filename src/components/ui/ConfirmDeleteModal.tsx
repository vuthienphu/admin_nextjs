'use client';

import React, { useState, useEffect } from 'react';

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  onConfirm: () => Promise<void> | void;
  onCancel: () => void;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  isOpen,
  onConfirm,
  onCancel,
}) => {
  const [showToast, setShowToast] = useState(false);

  const handleConfirm = async () => {
    await onConfirm();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

 useEffect(() => {
  if (!isOpen) {
    const timer = setTimeout(() => setShowToast(false), 0);
    return () => clearTimeout(timer);
  }
}, [isOpen]);


  if (!isOpen && !showToast) return null;

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-lg shadow-lg w-80 p-5">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Xác nhận xóa
            </h2>
            <p className="text-gray-600 mb-6">
              Bạn có chắc muốn xóa mục này không?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={onCancel}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
              >
                Hủy
              </button>
              <button
                onClick={handleConfirm}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}

      {showToast && (
        <div className="fixed bottom-5 right-5 bg-green-600 text-white px-4 py-2 rounded-lg shadow-md transition-opacity duration-500">
          ✅ Đã xóa thành công!
        </div>
      )}
    </>
  );
};
