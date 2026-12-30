import { Bookmark } from "lucide-react";
import React from "react";

function SaveButton({ saved, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex cursor-pointer items-center gap-1 rounded-xl border border-stone-300 p-2 text-sm font-semibold"
    >
      <Bookmark size={16} fill={saved ? "currentcolor" : "none"} />{" "}
      {saved ? "Saved" : "Save"}
    </button>
  );
}

export default SaveButton;
