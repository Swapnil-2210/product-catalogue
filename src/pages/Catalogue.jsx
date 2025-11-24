import { useEffect, useMemo, useState } from "react";
import response1 from "../data/response1.json";
import response2 from "../data/response2.json";
import Sidebar from "../components/Sidebar";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import Navbar from "../components/Navbar";
import Pagination from "../components/Pagination";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useNavigate } from "react-router-dom";

export default function Catalogue() {
  const [dataset, setDataset] = useState("default");
  const [categories, setCategories] = useState({});
  const [frequent, setFrequent] = useState([]);
  const [loading, setLoading] = useState(false);

  const [query, setQuery] = useState("");
  const [freqFilter, setFreqFilter] = useState("");
  const [sortOpt, setSortOpt] = useState("title_asc");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [collapsedSidebar, setCollapsedSidebar] = useState(false);

  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  const navigate = useNavigate();

  // Redirect if not authenticated
  useEffect(() => {
    const auth = sessionStorage.getItem("auth");
    if (!auth) navigate("/");
  }, []);

  // Switch datasets
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      if (dataset === "default") {
        setCategories(response1.categories);
        setFrequent(response1.frequent);
      } else {
        setCategories(response2.categories);
        setFrequent(response2.frequent);
      }

      // Reset filters on dataset switch
      setQuery("");
      setFreqFilter("");
      setSelectedCategory("");
      setPage(1);

      setLoading(false);
    }, 250);
  }, [dataset]);

  // FILTER + SEARCH + SORT LOGIC
  const processed = useMemo(() => {
    let arr = [...frequent];

    // console.log(selectedCategory);
    // console.log(categories);

    if (selectedCategory) {
      // for Default dataset (response1.json)
      if (dataset === "default") {
        if (categories[selectedCategory]) {
          arr = arr.filter((item) => item.cat === selectedCategory);
        } else {
          arr = arr.filter(
            (item) =>
              (item.subCat && item.subCat === selectedCategory) ||
              (item.subset && item.subset === selectedCategory)
          );
        }
      } else {
        // for other dataset (response2.json)
        const isTopRegion =
          categories[selectedCategory] &&
          typeof categories[selectedCategory] === "object";

        const countryList = isTopRegion
          ? Object.keys(categories[selectedCategory])
          : [];

        const normalize = (s) =>
          (s || "")
            .toString()
            .toUpperCase()
            .replace(/[^A-Z]/g, "");

        const iso3Guess = (name) => {
          if (!name) return "";
          const special = {
            UNITEDSTATESOFAMERICA: "USA",
            UNITEDKINGDOM: "GBR",
            RUSSIANFEDERATION: "RUS",
            SOUTHKOREA: "KOR",
            NORTHKOREA: "PRK",
            VIETNAM: "VNM",
            IRAN: "IRN",
            VENEZUELA: "VEN",
            BOLIVIA: "BOL",
            TANZANIA: "TZA",
            NEWZEALAND: "NZL",
            SOUTHAFRICA: "ZAF",
            UNITEDSTATES: "USA",
            UK: "GBR",
          };

          const n = normalize(name);
          if (special[n]) return special[n];
          return n.slice(0, 3);
        };

        arr = arr.filter((item) => {
          const itemRegion = (item.region || "").toString().toUpperCase();

          if (itemRegion === normalize(selectedCategory)) return true;

          if (isTopRegion) {
            return countryList.some((country) => {
              const guess = iso3Guess(country);
              return (
                itemRegion === guess ||
                itemRegion === normalize(country).slice(0, 3)
              );
            });
          }

          const selGuess = iso3Guess(selectedCategory);
          return (
            itemRegion === selGuess ||
            itemRegion === normalize(selectedCategory).slice(0, 3)
          );
        });
      }
    }

    // Frequency Filter
    if (freqFilter) {
      arr = arr.filter(
        (it) => (it.freq || "").toLowerCase() === freqFilter.toLowerCase()
      );
    }

    // Search filter
    if (query.trim() !== "") {
      const q = query.toLowerCase();
      arr = arr.filter(
        (it) =>
          it.title.toLowerCase().includes(q) || it.id.toLowerCase().includes(q)
      );
    }

    // Sorting
    const [key, dir] = sortOpt.split("_");
    arr.sort((a, b) => {
      const A = a[key].toLowerCase();
      const B = b[key].toLowerCase();
      if (A < B) return dir === "asc" ? -1 : 1;
      if (A > B) return dir === "asc" ? 1 : -1;
      return 0;
    });

    return arr;
  }, [
    frequent,
    selectedCategory,
    freqFilter,
    query,
    sortOpt,
    dataset,
    categories,
  ]);

  // PAGINATION LOGIC
  const pagedData = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return processed.slice(start, start + itemsPerPage);
  }, [processed, page]);

  const totalPages = Math.ceil(processed.length / itemsPerPage);

  const onToggleSidebar = () => setCollapsedSidebar((s) => !s);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onToggleSidebar={onToggleSidebar} />

      <div className="flex">
        {!collapsedSidebar && (
          <Sidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={(c) => {
              setSelectedCategory(c);
              setPage(1);
            }}
          />
        )}

        <div className="flex-1 p-6">
          <div className="mb-4 flex flex-col md:flex-row justify-between gap-3">
            <div className="flex gap-3">
              <button
                onClick={() => setDataset("default")}
                className={`px-3 py-1 rounded hover:bg-green-300 ${
                  dataset === "default"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                Default
              </button>

              <button
                onClick={() => setDataset("imf")}
                className={`px-3 py-1 rounded hover:bg-green-300 ${
                  dataset === "imf" ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                IMF
              </button>
            </div>

            <SearchBar
              onSearch={setQuery}
              onFilterFreq={setFreqFilter}
              onSortChange={setSortOpt}
            />
          </div>

          {/* List + Pagination */}
          {loading ? (
            <Skeleton count={10} height={40} />
          ) : (
            <>
              <ProductList data={pagedData} />

              <Pagination
                current={page}
                total={totalPages}
                onPageChange={setPage}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
