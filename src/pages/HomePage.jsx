import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Halftone from "../components/Halftone";
import LoadMessage from "../components/LoadMessage";
import { YEARS, getAllStudents } from "../services/studentService";

// Year 1 is the smallest dot, year 4 the biggest
const dotSize = (year) => `${0.35 + 0.25 * Math.min(4, Math.max(1, year || 1))}rem`;

function Dot({ year, index = 0, title }) {
  return (
    <span title={title} className="flex size-6 items-center justify-center">
      <span
        className="dot rounded-full bg-ink"
        style={{ width: dotSize(year), height: dotSize(year), "--i": index }}
      />
    </span>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [students, setStudents] = useState(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    getAllStudents()
      .then((res) => { setStudents(res.data); setFailed(false); })
      .catch(() => setFailed(true));
  }, []);

  useEffect(load, [load]);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/students?keyword=${encodeURIComponent(keyword.trim())}`);
  };

  // { CSE: [students], IT: [students], ... } with the biggest department first
  const groups = {};
  (students ?? []).forEach((s) => {
    const name = s.department || "No department";
    (groups[name] ??= []).push(s);
  });
  const departments = Object.entries(groups).sort((a, b) => b[1].length - a[1].length);

  return (
    <>
      <section className="bg-marigold px-5 sm:px-8">
        <div className="mx-auto grid max-w-6xl items-end gap-x-10 md:grid-cols-[1.1fr_1fr]">
          <div className="self-center pt-8 pb-6 md:py-16">
            <h1 className="text-[clamp(3.4rem,7vw,5.9rem)] leading-[0.9] md:whitespace-nowrap">
              Look up<br /> any student
            </h1>
            <form onSubmit={handleSearch} role="search" className="mt-8 flex max-w-lg">
              <input
                type="search"
                aria-label="Name, admission number or email"
                placeholder="Name, admission number or email"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="field min-w-0 flex-1 border-r-0"
              />
              <button className="btn btn-dark">Search</button>
            </form>
          </div>
          <Halftone className="mx-auto -mt-8 max-w-sm md:-mx-6 md:mt-0 md:w-[calc(100%+3rem)] md:max-w-none" />
        </div>
      </section>

      <section className="flex-1 bg-paper px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl">Every dot is a student</h2>

          {students === null ? (
            <LoadMessage failed={failed} onRetry={load} />
          ) : students.length === 0 ? (
            <div className="py-8">
              <p className="mb-4">There are no students yet.</p>
              <Link to="/add" className="btn btn-dark">Add the first student</Link>
            </div>
          ) : (
            <>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
                <span>A bigger dot means a senior year.</span>
                {YEARS.map((y) => (
                  <span key={y} className="flex items-center gap-1.5">
                    <Dot year={y} index={y} /> Year {y}
                  </span>
                ))}
              </div>

              <ul className="mt-8 border-t-2">
                {departments.map(([name, group]) => (
                  <li key={name} className="border-b-2">
                    <Link
                      to={`/students?department=${encodeURIComponent(name)}`}
                      className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 px-2 py-4 transition-colors hover:bg-marigold sm:grid-cols-[11rem_1fr_auto]"
                    >
                      <span className="text-xl font-semibold">{name}</span>
                      <span className="order-last col-span-2 flex flex-wrap sm:order-none sm:col-span-1">
                        {[...group]
                          .sort((a, b) => b.year - a.year)
                          .map((s, i) => (
                            <Dot key={s.id} year={s.year} index={i} title={`${s.name}, year ${s.year}`} />
                          ))}
                      </span>
                      <span>{group.length} {group.length === 1 ? "student" : "students"}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </>
  );
}
