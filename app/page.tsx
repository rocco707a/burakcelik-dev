export default function Page() {
  return (
    <section>
      <h1 className="mb-2 text-2xl font-semibold tracking-tight">
        Burak Çelik, MD
      </h1>
      <p className="mb-1 text-gray-700 dark:text-gray-300">
        Dermatology resident building tools at the intersection of medicine and AI.
      </p>
      <p className="mb-8 text-sm text-gray-500">Denizli, Türkiye</p>

      <h2 className="mt-12 mb-3 text-lg font-medium">About</h2>
      <p className="mb-8 leading-relaxed text-gray-700 dark:text-gray-300">
        I&apos;m a dermatology resident with a parallel obsession: building software
        with AI agents. Currently exploring the intersection of clinical medicine
        and applied AI through small, shipped projects. Long-term: figuring out
        what &quot;doctor&quot; means in the AI era.
      </p>

      <h2 className="mt-12 mb-3 text-lg font-medium">Projects</h2>
      <div className="mb-8 space-y-4">
        <div className="border-l-2 border-gray-200 dark:border-gray-700 pl-4">
          <h3 className="font-medium">
            <a
              href="https://github.com/rocco707a/burakcelik-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition-colors duration-200"
            >
              burakcelik.dev
            </a>
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            A personal home base. Built and shipped in a weekend.
          </p>
        </div>
        <p className="text-sm italic text-gray-500">
          Shipping 12 projects in 12 months. More coming.
        </p>
      </div>
    </section>
  );
}