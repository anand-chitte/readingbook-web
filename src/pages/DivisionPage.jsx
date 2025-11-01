import React, { useMemo, useState } from "react";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import { generateDivisionData } from "../data/useDummyData";

// Placeholder Form Component
const DivisionForm = ({ onClose }) => (
  <form className="space-y-4">
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Division Name
      </label>
      <input
        type="text"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
        placeholder="e.g., North Region Utility"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Manager Name
      </label>
      <input
        type="text"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
        placeholder="e.g., Jane Doe"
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
        Create Division
      </button>
    </div>
  </form>
);

const DivisionPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const data = useMemo(() => generateDivisionData(), []);

  const columns = [
    { header: "ID", accessorKey: "id", size: 50 },
    { header: "Division Name", accessorKey: "name" },
    { header: "Manager", accessorKey: "manager" },
    { header: "Region", accessorKey: "region" },
    { header: "Status", accessorKey: "status" },
    { header: "Created At", accessorKey: "createdAt" },
  ];

  const handleCreateNew = () => setIsModalOpen(true);

  return (
    <>
      <DataTable
        title="Division Management"
        columns={columns}
        data={data}
        onCreateNew={handleCreateNew}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Division"
      >
        <DivisionForm onClose={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
};

export default DivisionPage;
