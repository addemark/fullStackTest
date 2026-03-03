import "server-only";

type WeatherData = {
  id: number;
  location: string;
  date: string;
  temperature: number;
  humidity: number;
};

type SSRWeatherResponse = {
  data: WeatherData[];
  total_pages: number;
  current_page: number;
  generate_time: string;
};

async function getWeatherData(): Promise<SSRWeatherResponse> {
  const res = await fetch("http://localhost:8000/api/ssr", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
  return res.json();
}

export default async function DashboardSSR() {
  const { data, total_pages, current_page, generate_time } =
    await getWeatherData();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col gap-6 py-32 px-16 bg-white dark:bg-black">
        <div className="flex items-baseline justify-between">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Weather Data
          </h1>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            Page {current_page} of {total_pages} · generated {generate_time}
          </span>
        </div>

        <div className="grid gap-4">
          {data.map((item) => (
            <div
              key={item.id}
              className="w-full rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                    {item.location}
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {item.date}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      Temperature
                    </p>
                    <p className="text-xl font-semibold text-zinc-900 dark:text-white">
                      {item.temperature}°C
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      Humidity
                    </p>
                    <p className="text-xl font-semibold text-zinc-900 dark:text-white">
                      {item.humidity}%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
