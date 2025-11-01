import React, { useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  // REMOVED: getVisibleLeafColumns - It is not a direct export
  flexRender,
} from "@tanstack/react-table";
import {
  Search,
  ChevronUp,
  ChevronDown,
  Trash2,
  Edit,
  ChevronLeft,
  ChevronRight,
  Settings,
  Plus,
} from "lucide-react";

const DataTable = ({ columns, data, title, onCreateNew }) => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);
  const [columnVisibility, setColumnVisibility] = useState({});
  const [isColVizOpen, setIsColVizOpen] = useState(false); // State for dropdown visibility

  const tableColumns = useMemo(() => {
    // Adds the required Action column to the end of the user-provided columns
    return [
      ...columns,
      {
        id: "actions",
        header: "Actions",
        cell: () => (
          <div className="flex space-x-2 justify-center">
            <button className="text-blue-500 hover:text-blue-700">
              <Edit size={16} />
            </button>
            <button className="text-red-500 hover:text-red-700">
              <Trash2 size={16} />
            </button>
          </div>
        ),
        enableSorting: false,
        enableHiding: false, // Ensures the Actions column cannot be hidden
        size: 80,
      },
    ];
  }, [columns]);

  const table = useReactTable({
    data,
    columns: tableColumns,
    state: { globalFilter, sorting, columnVisibility },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility, // This enables column visibility features

    // Standard getter models:
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),

    // REMOVED: getVisibleLeafColumns: getVisibleLeafColumns(),

    initialState: {
      pagination: { pageSize: 10 },
    },
  });

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">{title}</h1>

      {/* Controls: Search, Column Visibility, and NEW BUTTON */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 space-y-3 sm:space-y-0">
        {/* Left Side: Search Input and Primary Button */}
        <div className="flex space-x-3 w-full sm:w-auto">
          {/* NEW: Primary Create Button */}
          {onCreateNew && (
            <button
              onClick={onCreateNew}
              className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition"
            >
              <Plus size={18} />
              <span>Add New</span>
            </button>
          )}

          {/* Search Input (Existing) */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={globalFilter ?? ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search all columns..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-gray-800"
            />
            <Search
              size={18}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            />
          </div>
        </div>

        {/* Column Visibility Dropdown Button - MADE DARK */}
        <div className="relative">
          <button
            onClick={() => setIsColVizOpen(!isColVizOpen)}
            // CHANGED: bg-white to bg-gray-700, added text-white, border-gray-600, hover to dark
            className="flex items-center space-x-2 px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg shadow-sm hover:bg-gray-600 transition"
          >
            <Settings size={18} />
            <span>Show/Hide Columns</span>
          </button>

          {/* Dropdown content remains light */}
          {isColVizOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-xl z-10 p-2">
              {table.getAllLeafColumns().map(
                (column) =>
                  column.getCanHide() && (
                    <div key={column.id} className="flex items-center p-1">
                      <input
                        {...{
                          type: "checkbox",
                          checked: column.getIsVisible(),
                          onChange: column.getToggleVisibilityHandler(),
                        }}
                        className="mr-2 rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                      />
                      <label className="text-sm">
                        {column.id.charAt(0).toUpperCase() + column.id.slice(1)}
                      </label>
                    </div>
                  )
              )}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          {/* Table Header - MADE DARK */}
          <thead className="bg-gray-800">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    colSpan={header.colSpan}
                    // CHANGED: text-gray-500 to text-gray-100
                    className="px-6 py-3 text-left text-xs font-medium text-gray-100 uppercase tracking-wider cursor-pointer select-none"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center justify-between group">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {header.column.getCanSort() && (
                        <span className="ml-1 opacity-50 group-hover:opacity-100 transition">
                          {{
                            asc: <ChevronUp size={14} />,
                            desc: <ChevronDown size={14} />,
                          }[header.column.getIsSorted()] ?? (
                            <ChevronUp
                              size={14}
                              className="opacity-0 group-hover:opacity-100"
                            />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          {/* Table Body remains light */}
          <tbody className="bg-white divide-y divide-gray-200">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-800"
                    style={{ width: cell.column.getSize() }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <span className="text-sm text-gray-700">
          Page{" "}
          <strong>
            {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount()}
          </strong>
        </span>
        <div className="flex space-x-2">
          {/* Previous Button - MADE DARK */}
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            // CHANGED: Light classes to dark classes
            className="p-2 border border-gray-600 rounded-full bg-gray-700 text-white disabled:opacity-50 hover:bg-gray-600"
          >
            <ChevronLeft size={16} />
          </button>
          {/* Next Button - MADE DARK */}
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            // CHANGED: Light classes to dark classes
            className="p-2 border border-gray-600 rounded-full bg-gray-700 text-white disabled:opacity-50 hover:bg-gray-600"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
