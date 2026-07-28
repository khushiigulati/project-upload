import React from "react";

export default function FilePicker({
  label,
  acceptedTypes,
  multiple = false,
  onFileSelect,
}) {
  return (
    <div className="mb-4">
      {}
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>

      {}
      <input
        type="file"
        accept={acceptedTypes}
        multiple={multiple}
        onChange={(e) =>
          onFileSelect(multiple ? e.target.files : e.target.files[0])
        }
        className="block w-full text-sm text-gray-600
                   file:mr-4 file:py-2 file:px-4
                   file:rounded-md file:border-0
                   file:text-sm file:font-semibold
                   file:bg-emerald-500 file:text-white
                   hover:file:bg-emerald-600
                   cursor-pointer border border-gray-300 rounded-md p-2"
      />
    </div>
  );
}