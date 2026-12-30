export function Navbar() {
  return (
    <header className="border-b border-stone-500 bg-white shadow-md shadow-emerald-900/15">
      <nav className="flex justify-around h-16 w-full">
        <a
          href=""
          className="inline-flex tracking-tight items-center  text-xl font-bold gap-2.5 "
        >
          <img src="/favicon.svg" alt="logo " width={34} height={34} />
          <span>JobFinder</span>
        </a>
        <div className="flex items-center gap-4">
          <a href="" className="text-md hover:text-blue-500 hover:underline">
            Browse Jobs
          </a>
          <span className="grid size-10 place-items-center rounded-full border border-violet-500 bg-linear-to-br from from-[#e7ddff] via-[#bda8f5] to-[#a68aee]">
            {" "}
            SD{" "}
          </span>
        </div>
      </nav>
    </header>
  );
}

// default export , named export
