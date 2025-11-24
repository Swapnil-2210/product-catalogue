import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function Sidebar({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  const [expanded, setExpanded] = useState(null);

  const toggleExpand = (region) => {
    setExpanded(expanded === region ? null : region);
  };

  return (
    <motion.aside
      initial={{ x: -10, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 lg:h-[90vh] h-screen bg-green-100 shadow-lg p-4 overflow-y-auto"
    >
      <h2 className="text-lg font-bold mb-4">Categories</h2>

      <ul>
        <li
          className={`py-2 px-2 cursor-pointer border-b rounded ${
            !selectedCategory ? "bg-blue-200" : ""
          } hover:bg-blue-300`}
          onClick={() => onSelectCategory("")}
        >
          All
        </li>

        {Object.keys(categories).map((region) => (
          <li key={region} className="mb-2">
            <div
              className={`flex justify-between items-center py-2 px-2 cursor-pointer border-b rounded hover:bg-blue-300 ${
                selectedCategory === region ? "bg-blue-200" : ""
              }`}
              onClick={() => {
                toggleExpand(region);
                onSelectCategory(region);
              }}
            >
              <span>{region}</span>
              <span>
                {expanded === region ? <ChevronUp /> : <ChevronDown />}
              </span>
            </div>

            {expanded === region && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="ml-4 mt-1 overflow-hidden"
              >
                {Object.keys(categories[region]).map((country) => (
                  <li
                    key={country}
                    onClick={() => onSelectCategory(country)}
                    className={`py-1 px-2 cursor-pointer rounded hover:bg-blue-300 ${
                      selectedCategory === country ? "bg-blue-100" : ""
                    }`}
                  >
                    {country}
                  </li>
                ))}
              </motion.ul>
            )}
          </li>
        ))}
      </ul>
    </motion.aside>
  );
}
