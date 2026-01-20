import { useState } from "react";
import { api } from "../Services/Api";
import Loader from "./Loader";

const Converter = ({ file, category, addHistory }) => {
  const [format, setFormat] = useState("");
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);

  // Define available formats for each category
  const formatOptions = {
    image: ["jpg", "png", "webp", "pdf"],
    data: ["csv", "json", "txt"],
    document: ["pdf"],
  };

  const getFormatOptions = () => {
    return formatOptions[category] || [];
  };

  const convert = async () => {
    if (!file) {
      alert("Please upload a file");
      return;
    }

    if (!format) {
      alert("Please select output format");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    try {
      const formData = new FormData();
      let endpoint = "";

      // IMAGE
      if (category === "image") {
        if (format === "pdf") {
          endpoint = "/document/images-to-pdf";
          // Handle multiple files for PDF conversion
          if (Array.isArray(file)) {
            file.forEach((f) => formData.append("files", f));
          } else {
            formData.append("files", file);
          }
        } else {
          endpoint = `/image/convert?format=${format}`;
          // Handle both single file and array
          const singleFile = Array.isArray(file) ? file[0] : file;
          formData.append("file", singleFile);
        }
      }

      // DATA
      if (category === "data") {
        endpoint = `/data/convert?format=${format}`;
        const singleFile = Array.isArray(file) ? file[0] : file;
        formData.append("file", singleFile);
      }

      // DOCUMENT
      if (category === "document") {
        endpoint = "/document/txt-to-pdf";
        // Handle both single file and array
        const singleFile = Array.isArray(file) ? file[0] : file;
        formData.append("file", singleFile);
        
        // Log file details for debugging
        console.log(`Document file: ${singleFile.name}, Type: ${singleFile.type}, Size: ${singleFile.size}`);
      }

      console.log(`Converting with endpoint: ${endpoint}, format: ${format}`);
      const response = await api.post(endpoint, formData, {
        responseType: "blob",
      });

      const blob = new Blob([response.data]);
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
      
      // Add to history
      if (addHistory) {
        const fileName = Array.isArray(file) ? file[0].name : file.name;
        addHistory({ name: fileName, format, category });
      }

    } catch (error) {
      console.error("Conversion error:", error);
      const errorMsg = error.response?.data?.message || error.message || "Unknown error";
      alert(`Conversion failed: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const availableFormats = getFormatOptions();

  return (
    <div className="mt-6">
      <label className="block text-sm text-gray-800 dark:text-white font-medium mb-2">
        Output Format
      </label>

      <select
        value={format}
        onChange={(e) => setFormat(e.target.value)}
        className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm mb-4 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
      >
        <option value="">Select format</option>
        {availableFormats.map((fmt) => (
          <option key={fmt} value={fmt}>
            {fmt.toUpperCase()}
          </option>
        ))}
      </select>

      <button
        onClick={convert}
        disabled={loading}
        className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 disabled:opacity-50"
      >
        {loading ? "Converting..." : "Convert File"}
      </button>

      {loading && <Loader />}

      {downloadUrl && (
        <a
          href={downloadUrl}
          download={`converted.${format}`}
          className="block text-center mt-4 bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
        >
          Download Converted File
        </a>
      )}
    </div>
  );
};

export default Converter;
