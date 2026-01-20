import { useState } from "react";

const MAX_SIZE_MB = 10;

const FileUpload = ({ onFileSelect, multiple, resetDownload }) => {
  const [error, setError] = useState("");
  const [fileNames, setFileNames] = useState("");

  const handleChange = (e) => {
    const files = Array.from(e.target.files);

    for (let file of files) {
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        setError(`"${file.name}" exceeds ${MAX_SIZE_MB}MB limit`);
        return;
      }
    }

    setError("");
    setFileNames(files.map(f => f.name).join(", "));
    onFileSelect(multiple ? files : files[0]);
    resetDownload();
  };

  return (
    <div className="mt-4">
      <label className="block text-sm text-gray-800 dark:text-white font-medium mb-2">
        Upload File
      </label>

      <input
        type="file"
        multiple={multiple}
        onChange={handleChange}
        className="w-full border border-gray-300 dark:border-gray-600
                    rounded-md px-3 py-2 text-sm
                bg-white dark:bg-gray-700
                text-gray-800 dark:text-white"
      />

      {fileNames && (
        <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 break-words">
          {fileNames}
        </p>
      )}

      {error && (
        <p className="text-xs text-red-500 mt-2">{error}</p>
      )}
    </div>
  );
};

export default FileUpload;
