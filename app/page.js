import Link from 'next/link';

export default function WelcomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200 text-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-slate-100 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-4xl rounded-[2rem] border border-slate-200/70 bg-white/90 p-10 shadow-2xl shadow-slate-300/40 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/85 dark:shadow-black/20">
        <div className="flex flex-col gap-6">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-sky-600 dark:text-sky-400 font-semibold">Welcome</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Welcome to the Todo Application</h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-700 dark:text-slate-300">
              Organize your day with a clean and simple todo experience. Add tasks, remove completed items, and keep your daily workflow focused with a responsive interface built for both desktop and mobile.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="space-y-2 text-slate-600 dark:text-slate-300">
              <p className="font-semibold">What you can do:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Add tasks quickly with a simple input form.</li>
                <li>Delete completed items with a single click.</li>
                <li>Use the mobile bottom navigation and desktop sidebar seamlessly.</li>
              </ul>
            </div>
            <Link href="/todo" className="inline-flex items-center justify-center rounded-full bg-sky-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-700">
              Go to Todo App
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

