import { useState } from "react";
import Header from "./Components/Header";
import FileUpload from "./Components/FileUpload";
import Converter from "./Components/Converter";
import History from "./Components/History";


const App = () => {
  const [category, setCategory] = useState("image");
  const [file, setFile] = useState(null);
  const [history, setHistory] = useState([]);

  return (
    <>
      <Header />

      {/* FULL PAGE CENTERING */}
      <div className="min-h-screen bg-gray-400 dark:bg-gray-900 flex place-items-start justify-center">

        {/* CENTER CARD */}
        <div className="w-[380px] sm:w-[420px] bg-white dark:bg-gray-800 rounded-xl shadow-lg p-10">

          <label className="block text-sm text-gray-800 dark:text-white font-medium mb-2">
            Select Category
          </label>

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setFile(null);
            }}
            className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm mb-4
                       bg-white dark:bg-gray-700
                       text-gray-800 dark:text-white"
          >
            <option value="image">Image</option>
            <option value="data">Data</option>
            <option value="document">Document</option>
          </select>

          <FileUpload
            onFileSelect={setFile}
            multiple={category !== "data"}
            resetDownload={() => { }}
          />

          {file && (
            <Converter
              file={file}
              category={category}
              addHistory={(item) =>
                setHistory([item, ...history])
              }
            />
          )}

          <History history={history} />
        </div>
      </div>
    </>
  );
};

export default App;
