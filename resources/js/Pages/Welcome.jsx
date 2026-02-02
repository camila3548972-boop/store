
import React from 'react';

export default function Welcome() {
  return (
    <div className="relative sm:flex sm:justify-center sm:items-center min-h-screen bg-dots-darker bg-center bg-gray-100 dark:bg-dots-lighter dark:bg-gray-900 selection:bg-red-500 selection:text-white">
      <div className="max-w-7xl mx-auto p-6 lg:p-8">
        <div className="flex justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            className="w-16 h-16 stroke-red-500"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
            />
          </svg>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <a
              href="https://laravel.com/docs"
              className="scale-100 p-6 bg-white dark:bg-gray-800/50 dark:bg-gradient-to-bl from-gray-700/50 via-transparent dark:ring-1 dark:ring-inset dark:ring-white/5 rounded-lg shadow-2xl shadow-gray-500/20 dark:shadow-none flex motion-safe:hover:scale-[1.01] transition-all duration-250 focus:outline focus:outline-2 focus:outline-red-500"
            >
              <div>
                <div className="h-16 w-16 bg-red-50 dark:bg-red-800/20 flex items-center justify-center rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    className="w-7 h-7 stroke-red-500"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                    />
                  </svg>
                </div>

                <h2 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                  Documentation
                </h2>

                <p className="mt-4 text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  Laravel has wonderful documentation covering every aspect of
                  the framework. Whether you are a newcomer or have prior
                  experience with Laravel, we recommend reading our
                  documentation from beginning to end.
                </p>
              </div>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                className="self-center shrink-0 stroke-red-500 w-6 h-6 mx-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
                />
              </svg>
            </a>

            <a
              href="https://laracasts.com"
              className="scale-100 p-6 bg-white dark:bg-gray-800/50 dark:bg-gradient-to-bl from-gray-700/50 via-transparent dark:ring-1 dark:ring-inset dark:ring-white/5 rounded-lg shadow-2xl shadow-gray-500/20 dark:shadow-none flex motion-safe:hover:scale-[1.01] transition-all duration-250 focus:outline focus:outline-2 focus:outline-red-500"
            >
              <div>
                <div className="h-16 w-16 bg-red-50 dark:bg-red-800/20 flex items-center justify-center rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    className="w-7 h-7 stroke-red-500"
                  >
                    <path
                      strokeLinecap="round"
                      d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
                    />
                  </svg>
                </div>

                <h2 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                  Laracasts
                </h2>

                <p className="mt-4 text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  Laracasts offers thousands of video tutorials on Laravel,
                  PHP, and JavaScript development. Check them out, see for
                  yourself, and massively level up your development skills in
                  the process.
                </p>
              </div>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                className="self-center shrink-0 stroke-red-500 w-6 h-6 mx-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
                />
              </svg>
            </a>

            <a
              href="https://laravel-news.com"
              className="scale-100 p-6 bg-white dark:bg-gray-800/50 dark:bg-gradient-to-bl from-gray-700/50 via-transparent dark:ring-1 dark:ring-inset dark:ring-white/5 rounded-lg shadow-2xl shadow-gray-500/20 dark:shadow-none flex motion-safe:hover:scale-[1.01] transition-all duration-250 focus:outline focus:outline-2 focus:outline-red-500"
            >
              <div>
                <div className="h-16 w-16 bg-red-50 dark:bg-red-800/20 flex items-center justify-center rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    className="w-7 h-7 stroke-red-500"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 18V7.125c0-.621.504-1.125 1.125-1.125H9.75v1.5H6.75v1.5h.75m1.5-3h.375m-3.75 3h.375M9 12h.375m-3.75 3h.375m0-3h.375m"
                    />
                  </svg>
                </div>

                <h2 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                  Laravel News
                </h2>

                <p className="mt-4 text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  Laravel News is a community driven portal and newsletter
                  aggregating all of the latest and most important news in the
                  Laravel ecosystem, including new package releases and
                  tutorials.
                </p>
              </div>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                className="self-center shrink-0 stroke-red-500 w-6 h-6 mx-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
                />
              </svg>
            </a>

            <div className="scale-100 p-6 bg-white dark:bg-gray-800/50 dark:bg-gradient-to-bl from-gray-700/50 via-transparent dark:ring-1 dark:ring-inset dark:ring-white/5 rounded-lg shadow-2xl shadow-gray-500/20 dark:shadow-none flex motion-safe:hover:scale-[1.01] transition-all duration-250 focus:outline focus:outline-2 focus:outline-red-500">
              <div>
                <div className="h-16 w-16 bg-red-50 dark:bg-red-800/20 flex items-center justify-center rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    className="w-7 h-7 stroke-red-500"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.115 5.19l.319 1.913A6 6 0 008.11 10.36L9.75 12l-.387.775c-.217.433-.132.956.21 1.298l1.348 1.348c.21.21.329.497.329.795v1.089c0 .426.24.815.622 1.006l.153.076c.433.217.956.132 1.298-.21l.775-.387 1.64.656a6 6 0 002.148-.044l1.913.319a2.25 2.25 0 011.64 2.19l-.319 1.913a2.25 2.25 0 01-2.19 1.64l-1.913-.319a6 6 0 00-2.148.044l-1.64-.656-.775.387c-.433.217-.956.132-1.298-.21l-1.348-1.348a1.125 1.125 0 01-.329-.795V14.25c0-.426-.24-.815-.622-1.006l-.153-.076c-.433-.217-.956-.132-1.298.21l-.775.387-1.64-.656a6 6 0 00-2.148.044l-1.913.319a2.25 2.25 0 01-1.64-2.19l.319-1.913a2.25 2.25 0 012.19-1.64l1.913.319a6 6 0 002.148-.044l1.64.656.775-.387c.433-.217.956-.132 1.298.21l1.348 1.348c.21.21.329.497.329.795v1.089c0 .426.24.815.622 1.006l.153.076c.433.217.956.132 1.298-.21l.775-.387 1.64.656a6 6 0 002.148-.044l1.913.319a2.25 2.25 0 011.64 2.19l-.319 1.913a2.25 2.25 0 01-2.19 1.64l-1.913-.319a6 6 0 00-2.148.044l-1.64-.656-.775.387c-.433.217-.956.132-1.298-.21l-1.348-1.348a1.125 1.125 0 01-.329-.795V14.25c0-.426-.24-.815-.622-1.006l-.153-.076c-.433-.217-.956-.132-1.298.21l-.775.387-1.64-.656a6 6 0 00-2.148-.044l-1.913.319a2.25 2.25 0 01-1.64-2.19l.319-1.913z"
                    />
                  </svg>
                </div>

                <h2 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                  Vibrant Ecosystem
                </h2>

                <p className="mt-4 text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  Laravel's robust library of first-party tools and libraries,
                  such as{' '}
                  <a
                    href="https://forge.laravel.com"
                    className="underline hover:text-white focus:outline focus:outline-2 focus:outline-red-500"
                  >
                    Forge
                  </a>
                  ,{' '}
                  <a
                    href="https://vapor.laravel.com"
                    className="underline hover:text-white focus:outline focus:outline-2 focus:outline-red-500"
                  >
                    Vapor
                  </a>
                  ,{' '}
                  <a
                    href="https://nova.laravel.com"
                    className="underline hover:text-white focus:outline focus:outline-2 focus:outline-red-500"
                  >
                    Nova
                  </a>
                  , and{' '}
                  <a
                    href="https://envoyer.io"
                    className="underline hover:text-white focus:outline focus:outline-2 focus:outline-red-500"
                  >
                    Envoyer
                  </a>{' '}
                  help you take your projects to the next level. Pair them with
                  powerful open source libraries like{' '}
                  <a
                    href="https://laravel-livewire.com"
                    className="underline hover:text-white focus:outline focus:outline-2 focus:outline-red-500"
                  >
                    Livewire
                  </a>
                  ,{' '}
                  <a
                    href="https://inertiajs.com"
                    className="underline hover:text-white focus:outline focus:outline-2 focus:outline-red-500"
                  >
                    Inertia
                  </a>
                  , &amp;{' '}
                  <a
                    href="https://alpinejs.dev"
                    className="underline hover:text-white focus:outline focus:outline-2 focus:outline-red-500"
                  >
                    Alpine.js
                  </a>{' '}
                  for even greater power.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-16 px-0 sm:items-center sm:justify-between">
          <div className="text-center text-sm text-gray-500 dark:text-gray-400 sm:text-left">
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/sponsors/taylorotwell"
                className="group inline-flex items-center hover:text-gray-700 dark:hover:text-white focus:outline focus:outline-2 focus:outline-red-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  className="-mt-px mr-1 w-5 h-5 stroke-gray-400 dark:stroke-gray-600 group-hover:stroke-gray-600 dark:group-hover:stroke-gray-400"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                  />
                </svg>
                Sponsor
              </a>
            </div>
          </div>

          <div className="ml-4 text-center text-sm text-gray-500 dark:text-gray-400 sm:text-right sm:ml-0">
            Laravel v{laravelVersion} (PHP v{phpVersion})
          </div>
        </div>
      </div>
    </div>
  );
}
