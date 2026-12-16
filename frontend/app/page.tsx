"use client";
import Header from "./components/Header";
import React from "react";

const temperatureTicks = [30, 25, 20, 15, 10, 5, 0];
const months = [
  { short: "Jan", full: "January" },
  { short: "Feb", full: "February" },
  { short: "Mar", full: "March" },
  { short: "Apr", full: "April" },
  { short: "May", full: "May" },
  { short: "Jun", full: "June" },
  { short: "Jul", full: "July" },
  { short: "Aug", full: "August" },
  { short: "Sep", full: "September" },
  { short: "Oct", full: "October" },
  { short: "Nov", full: "November" },
  { short: "Dec", full: "December" },
];

const fakeData = [
  {
    id: 1,
    sensor_name: "TS_001",
    description: "Current temperature in the server room.",
    month: "January",
    value: 22,
  },
  {
    id: 2,
    sensor_name: "BS_001",
    description: "Current temperature in the server room.",
    month: "February",
    value: 25,
  },
  {
    id: 3,
    sensor_name: "SS_001",
    description: "Current temperature in the server room.",
    month: "March",
    value: 20,
  },
];

type SensorData = {
  id: number;
  sensor_name: string;
  description: string;
  month: string;
  value: number;
};

export default function Home() {
  const [sensorData, setSensorData] = React.useState<SensorData[]>([]);

  function fetchSensorData(): Promise<SensorData[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(fakeData);
      }, 1000);
    });
  }

  React.useEffect(() => {
    // Simulate fetching data from an API
    fetchSensorData().then((data) => {
      setSensorData(data);
    });
  }, []);
  return (
    <div
      className="
        flex min-h-screen flex-1 flex-col
        items-center justify-center
        font-sans
      "
    >
      <Header />

      <main
        className="
          flex h-full w-full flex-1
          items-center items-start justify-between
          px-4 py-8 sm:px-8 lg:px-16 lg:py-16
          bg-white dark:bg-white/70
        "
      >
        <div className="flex h-full w-full flex-col gap-12">
          <div
            className="
              flex w-full flex-col justify-center gap-4
              rounded-md bg-yellow-200 p-4
            "
          >
            <label className="font-bold text-black">Sensoren</label>
            <div className="grid h-full w-full grid-cols-3 gap-4">
              {sensorData.length === 0 ? (
                <div
                  className="
                        flex flex-col items-center justify-center gap-2
                        rounded-md bg-green-200 p-4
                  "
                >
                  <h2 className="text-2xl font-bold text-black">Placeholder</h2>
                  <p className="text-black">Sensor description</p>
                  <p className="text-xl font-semibold text-black">Value</p>
                </div>
              ) : null}

              {sensorData.map((sensor) => (
                <div
                  key={sensor.id}
                  className="
                    flex flex-col items-center justify-center gap-2
                    rounded-md bg-green-200 p-4
                  "
                >
                  <h2 className="text-2xl font-bold text-black">{sensor.sensor_name}</h2>
                  <p className="text-black">{sensor.description}</p>
                  <p className="text-xl font-semibold text-black">{sensor.value}</p>
                </div>
              ))}
            </div>
          </div>

            <div
              className="
              flex w-full flex-col gap-4
              rounded-md bg-white/70 p-4
            "
            >
              <label className="font-bold text-black">Temperaturverlauf</label>
              <div
                role="img"
                aria-label="Temperature graph from January to December, with temperatures from 0 to 30 degrees Celsius in 5 degree steps"
                className="
                grid w-full
                grid-cols-[1.25rem_2.5rem_minmax(0,1fr)]
                grid-rows-[auto_auto_auto] gap-x-1
                sm:grid-cols-[1.5rem_3rem_minmax(0,1fr)] sm:gap-x-2
              "
              >
                <span
                  className="
                  row-start-1 flex items-center justify-center self-stretch
                  text-sm text-black
                "
                >
                  y
                </span>
                <div
                  className="
                  row-start-1 flex min-h-40 flex-col justify-between py-0.5
                  text-right text-[0.65rem] text-gray-700 sm:text-xs
                "
                >

                  {temperatureTicks.map((temperature) => (
                    <span key={temperature}>{temperature}°C</span>
                  ))}
                </div>
                <div
                  className="
                  relative row-start-1 min-h-40 w-full
                  aspect-[2/1] border-b border-l border-gray-500
                  sm:aspect-[4/1] lg:aspect-[6/1]
                "
                >
                  <div className="absolute inset-0 grid grid-cols-12 items-end">
                    {fakeData.map((item) => (
                      <div
                        key={item.month}
                        className="flex h-full items-end justify-center"
                      >
                        <div
                          className="
                          mx-0.5 w-full rounded-t-md bg-blue-500
                        "
                          style={{
                            height: `${(item.value / 30) * 100}%`,
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div
                  className="
                  col-start-3 row-start-2 grid grid-cols-12
                  justify-items-center text-[0.6rem] text-gray-700 sm:text-xs
                "
                >
                  {months.map((month) => (
                    <span key={month.short} className="whitespace-nowrap">
                      <span className="md:hidden">{month.short}</span>
                      <span className="hidden md:inline">{month.full}</span>
                    </span>
                  ))}
                </div>
                <span
                  className="
                  col-start-3 row-start-3 justify-self-center
                  text-sm text-black
                "
                >
                  x
                </span>
              </div>
            </div>
          </div>
      </main>
    </div>
  );
}
