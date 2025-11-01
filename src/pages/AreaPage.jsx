import React, { useMemo, useState } from "react";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import { generateAreaData } from "../data/useDummyData";

// Placeholder Form Component
const AreaForm = ({ onClose }) => (
  <form className="space-y-4">
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Area Name
      </label>
      <input
        type="text"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
        placeholder="e.g., Central Business District"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Parent Division
      </label>
      <select
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
      >
        <option>North</option>
        <option>South</option>
      </select>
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
        Create Area
      </button>
    </div>
  </form>
);

const AreaPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const data = useMemo(() => generateAreaData(), []);

  const columns = [
    { header: "ID", accessorKey: "id", size: 50 },
    { header: "Area Name", accessorKey: "name" },
    { header: "Division", accessorKey: "division" },
    { header: "Consumers", accessorKey: "totalConsumers" },
    { header: "Status", accessorKey: "status" },
    { header: "Created At", accessorKey: "createdAt" },
  ];

  const handleCreateNew = () => setIsModalOpen(true);

  return (
    <>
      <DataTable
        title="Area Management"
        columns={columns}
        data={data}
        onCreateNew={handleCreateNew}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Area"
      >
        <AreaForm onClose={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
};

export default AreaPage;
