import React, { useMemo, useState } from "react";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import { generateMeterData } from "../data/useDummyData";

// Placeholder Form Component
const MeterForm = ({ onClose }) => (
  <form className="space-y-4">
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Meter Serial Number
      </label>
      <input
        type="text"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
        placeholder="MID-98765"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Consumer ID / Name
      </label>
      <input
        type="text"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
        placeholder="Search and select consumer"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700">Model</label>
      <select
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
      >
        <option>Type-A</option>
        <option>Type-B (Smart)</option>
        <option>Legacy</option>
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
        Install Meter
      </button>
    </div>
  </form>
);

const MeterPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const data = useMemo(() => generateMeterData(), []);

  const columns = [
    { header: "Meter ID", accessorKey: "id", size: 80 },
    { header: "Consumer ID", accessorKey: "consumerId" },
    { header: "Model", accessorKey: "model" },
    { header: "Last Reading", accessorKey: "lastReading" },
    { header: "Installed Date", accessorKey: "installedDate" },
  ];

  const handleCreateNew = () => setIsModalOpen(true);

  return (
    <>
      <DataTable
        title="Meter Management"
        columns={columns}
        data={data}
        onCreateNew={handleCreateNew}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Register New Meter"
      >
        <MeterForm onClose={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
};

export default MeterPage;
