"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type WeatherData = {
  id: number;
  location: string;
  date: string;
  temperature: number;
  humidity: number;
};

export default function DashboardCSR() {
  const searchParams = useSearchParams();
  const locationId = searchParams.get("location_id");

  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(!!locationId);

  useEffect(() => {
    if (!locationId) return;

    fetch(`http://localhost:8000/api/csr?location_id=${locationId}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json() as Promise<WeatherData>;
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, [locationId]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="w-full rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          {!locationId && (
            <p className="text-sm text-red-500">No location_id provided</p>
          )}
          {loading && (
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Loading...
            </p>
          )}
          {error && <p className="text-sm text-red-500">{error}</p>}
          {data && (
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {data.location}
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {data.date}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Temperature
                  </p>
                  <p className="text-xl font-semibold text-zinc-900 dark:text-white">
                    {data.temperature}°C
                  </p>
                </div>
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Humidity
                  </p>
                  <p className="text-xl font-semibold text-zinc-900 dark:text-white">
                    {data.humidity}%
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
