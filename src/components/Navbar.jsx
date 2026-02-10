import { useEffect, useState } from "react";

const Navbar = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm p-4 flex justify-between">
      <h1 className="font-semibold text-gray-900 dark:text-white">
        Analytics Dashboard
      </h1>

      <button
        onClick={() => setDark(!dark)}
        className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
      >
        {dark ? "Light" : "Dark"}
      </button>
    </header>
  );
};

export default Navbar;
