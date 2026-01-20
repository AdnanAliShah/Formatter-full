import { useContext } from "react";
import { ThemeContext } from "../Components/Themecontext";

const Header = () => {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <header className="bg-gray-900 text-white py-6">
  <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
    <div className="text-center sm:text-left">
      <h1 className="text-2xl font-bold">Universal File Converter</h1>
      <p className="text-sm text-gray-300">
        Convert Images, Documents & Data Files
      </p>
    </div>

    <button
      onClick={() => setDark(!dark)}
      className="bg-gray-700 px-4 py-2 rounded text-sm hover:bg-gray-600"
    >
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  </div>
</header>

  );
};

export default Header;
