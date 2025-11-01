import React, { useMemo, useState } from "react";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import { generateZoneData } from "../data/useDummyData";

// Placeholder Form Component
const ZoneForm = ({ onClose }) => (
  <form className="space-y-4">
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Zone Name
      </label>
      <input
        type="text"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
        placeholder="e.g., Zone 1A"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Parent Area
      </label>
      <select
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
      >
        <option>CBD</option>
        <option>Residential West</option>
      </select>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Assigned Meter Readers
      </label>
      <input
        type="number"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
        placeholder="e.g., 5"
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
        Create Zone
      </button>
    </div>
  </form>
);

const ZonePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const data = useMemo(() => generateZoneData(), []);

  const columns = [
    { header: "ID", accessorKey: "id", size: 50 },
    { header: "Zone Name", accessorKey: "name" },
    { header: "Area", accessorKey: "area" },
    { header: "Meter Readers", accessorKey: "meterReaders" },
    { header: "Status", accessorKey: "status" },
    { header: "Created At", accessorKey: "createdAt" },
  ];

  const handleCreateNew = () => setIsModalOpen(true);

  return (
    <>
      <DataTable
        title="Zone Management"
        columns={columns}
        data={data}
        onCreateNew={handleCreateNew}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Zone"
      >
        <ZoneForm onClose={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
};

export default ZonePage;
