import { Search } from "lucide-react";
import React from "react";

const SearchBar = ({ query, setQuery }) => {
  return (
    <div className="mb-6 border border-gray-300 p-4 rounded-lg">
      <div className="flex gap-2 border border-gray-300 rounded-lg focus-within:bg-slate-100">
        <div className="flex h-full items-center  py-2 px-4 flex-col justify-center rounded-lg">
          <Search width={20} height={20} />
        </div>

        <input
          type="text"
          id="job-search"
          placeholder="Search by title or company.."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-w-0 flex-1 rounded-lg  py-2  focus:outline-0 "
        />
        <button
          className="rounded-lg px-4 py-2 text-white bg-emerald-600 hover:bg-emerald-800 "
          onClick={() => setQuery("")}
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
