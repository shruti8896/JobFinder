import React, { useLayoutEffect } from "react";
import SaveButton from "./SaveButton";

function JobCard({ job, onApply, saved, onToggleSave, onKnowMoreClick }) {
  // const data={category:technical, role" "developer"}  => {category, role}=data
  return (
    <article className="flex flex-col rounded-2xl border border-stone-300 bg-white p-5 shadow-lg shadow-emerald-950/15 transition-shadow hover:shadow-xl hover:shadow-emerald-950/20">
      <div className="mb-3 flex items-start justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-green-100 font-serif text-xl font-bold text-green-900">
          {job.mark}
        </span>
        <span className="rounded-full bg-stone-100 px-2.5 py-1 text-sm text-stone-700">
          {job.category || "Category"}
        </span>
      </div>
      <p className="text-sm font-semibold text-stone-600">{job.company}</p>
      <h3 className="mt-1 text-xl font-bold leading-tight">{job.role}</h3>
      <p className="mt-1 text-sm text-stone-600">
        {job.location} . {job.Type}
      </p>
      <div className="mt-4 mb-5 border-t border-stone-200 pt-3">
        <h4 className="text-sm font-semibold">Key responsibilities: </h4>

        <ul className="">
          {job.responsibilities.map((resp) => (
            <li>{resp}</li>
          ))}
        </ul>
      </div>
      <div className="mt-auto grid grid-cols-[1fr_auto_auto] gap-2">
        <button
          type="button"
          className="cursor-pointer rounded-lg bg-[#182b24] px-3 py-2.5 text-sm font-semibold text-white hover:bg-[#315142]"
          onClick={onApply}
        >
          Apply
        </button>
        <button
          type="button"
          className="cursor-pointer rounded-lg border border-stone-300 px-3 py-2.5 text-sm font-semibold hover:bg-stone-100"
          onClick={onKnowMoreClick}
        >
          Know more
        </button>
        <SaveButton saved={saved} onClick={() => onToggleSave(job.id)} />
      </div>
    </article>
  );
}

export default JobCard;
