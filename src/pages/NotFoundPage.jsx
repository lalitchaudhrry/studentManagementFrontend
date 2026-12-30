import { Link } from "react-router-dom";
import Halftone from "../components/Halftone";

export default function NotFoundPage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center bg-marigold px-5 pb-16 text-center">
      <div className="w-full max-w-3xl">
        <Halftone scene="404" />
      </div>
      <h1 className="mt-6 text-4xl md:text-5xl">This page is not on the register</h1>
      <p className="mt-3">The link may be old or mistyped.</p>
      <Link to="/students" className="btn btn-dark mt-6">See all students</Link>
    </section>
  );
}
