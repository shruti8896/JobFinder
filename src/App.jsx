import { createElement, useState } from "react";
import "./App.css";
import { Navbar } from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import JobCard from "./components/JobCard";
import { jobs } from "./jobs";
import SearchBar from "./components/SearchBar";
import { use } from "react";

function readSavedJobs() {
  try {
    const savedJobs = JSON.parse(localStorage.getItem("savedJobsKey"));
    return Array.isArray(savedJobs) ? savedJobs : [];
  } catch (error) {
    return [];
  }
}

function App() {
  const [count, setCount] = useState(0);
  const [savedJobIds, setSavedJobIds] = useState(readSavedJobs);
  const [query, setQuery] = useState("");

  const matchingJobs = jobs.filter(
    (job) =>
      job.role.toLowerCase().includes(query.trim().toLowerCase()) ||
      job.company.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const jobsToDisplay = matchingJobs.length > 0 ? matchingJobs : jobs;

  function apply(params) {
    alert("Job applied!!");
  }

  function knowMore(params) {
    alert("Button clicked!!");
  }

  function toggleSavedJob(jobId) {
    const nextSavedJobIds = savedJobIds.includes(jobId)
      ? savedJobIds.filter((id) => id !== jobId)
      : [...savedJobIds, jobId];

    setSavedJobIds(nextSavedJobIds);

    try {
      localStorage.setItem("savedJobsKey", JSON.stringify(nextSavedJobIds));
    } catch (error) {}
  }

  return (
    <>
      <Navbar />

      <div className="w-[calc(100%-2rem)] max-w-300 mx-auto mt-4 flex flex-col gap-4">
        <Hero />
        <SearchBar query={query} setQuery={setQuery} />
      </div>

      <div></div>

      <div className="grid grid-cols-3 gap-6 max-w-300 mt-4 mx-auto">
        {jobsToDisplay.length &&
          jobsToDisplay.map((job, index) => (
            <JobCard
              job={job}
              onApply={apply}
              saved={savedJobIds.includes(job.id)}
              onToggleSave={toggleSavedJob}
              onKnowMoreClick={knowMore}
              key={index}
            />
          ))}
      </div>

      <Footer />
    </>
  );
}

export default App;
