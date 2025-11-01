import React, { useMemo, useState } from "react";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import { generateConsumerData } from "../data/useDummyData";

// Placeholder Form Component
const ConsumerForm = ({ onClose }) => (
  <form className="space-y-4">
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Full Name
      </label>
      <input
        type="text"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
        placeholder="e.g., John Smith"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700">Address</label>
      <input
        type="text"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
        placeholder="123 Main St, Anytown"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700">Phone</label>
      <input
        type="tel"
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
        placeholder="123-456-7890"
      />
    </div>
    <div className="flex justify-end space-x-3 pt-4">
      <button
        type="button"
        onClick={onClose}
        className="px-4 py-2 text-gray-700 bg-white border rounded-md hover:bg-gray-50"
      >
        Cancel
      </button>
      <button
        type="submit"
        className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
      >
        Register Consumer
      </button>
    </div>
  </form>
);

const ConsumerPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const data = useMemo(() => generateConsumerData(), []);

  const columns = [
    { header: "Consumer ID", accessorKey: "id", size: 80 },
    { header: "Name", accessorKey: "name" },
    { header: "Meter ID", accessorKey: "meterId" },
    { header: "Address", accessorKey: "address" },
    { header: "Phone", accessorKey: "phone" },
    { header: "Join Date", accessorKey: "joinDate" },
  ];

  const handleCreateNew = () => setIsModalOpen(true);

  return (
    <>
      <DataTable
        title="Consumer Management"
        columns={columns}
        data={data}
        onCreateNew={handleCreateNew}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Register New Consumer"
      >
        <ConsumerForm onClose={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
};

export default ConsumerPage;
