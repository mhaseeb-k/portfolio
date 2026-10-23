import { Link } from "react-router-dom";

function Experimental() {
    return (
        <div className="ambient-surface min-h-screen text-zinc-100">

            <Link
                to="/"
                className="ml-6 mt-6 inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
            >
                ← Back
            </Link>
            <main className="flex min-h-[80vh] items-center justify-center px-6">

                <div className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900/40 p-10 text-center shadow-xl backdrop-blur-sm">
                    <span className="mb-4 inline-block rounded-full border border-zinc-700 bg-zinc-800/60 px-3 py-1 text-xs font-medium uppercase tracking-wider text-zinc-400">
                        Experimental
                    </span>

                    <h1 className="text-4xl font-bold tracking-tight">
                        Experimental Page
                    </h1>

                    <p className="mt-4 text-zinc-400">
                        This page is under construction. Interesting things are coming soon.
                    </p>
                </div>
            </main>
        </div>
    );
}

export default Experimental;
