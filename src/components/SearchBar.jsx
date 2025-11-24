import { useState, useEffect } from "react";
import debounce from "lodash.debounce";
import { motion } from "framer-motion";

export default function SearchBar({ onSearch, onFilterFreq, onSortChange }) {
  const [query, setQuery] = useState("");
  const [freq, setFreq] = useState("");
  const [sort, setSort] = useState("title_asc");


  const debounced = debounce((q) => onSearch(q), 300);

  useEffect(() => {
    debounced(query);
    return () => debounced.cancel();
  }, [query]);

  useEffect(() => {
    onFilterFreq(freq);
  }, [freq]);

  useEffect(() => {
    onSortChange(sort);
  }, [sort]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col md:flex-row gap-3 items-start md:items-center"
    >
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by title or id..."
        className="border p-2 rounded w-full md:w-1/3"
      />

      <select
        value={freq}
        onChange={(e) => setFreq(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">All Frequency</option>
        <option value="Annual">Annual</option>
        <option value="Monthly">Monthly</option>
        <option value="Quarterly">Quarterly</option>
        <option value="Daily">Daily</option>
        <option value="BiMonthly">BiMonthly</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="title_asc">Title → A → Z</option>
        <option value="title_desc">Title → Z → A</option>
        <option value="id_asc">ID → Asc</option>
        <option value="id_desc">ID → Desc</option>
      </select>
    </motion.div>
  );
}
