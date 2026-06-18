import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function SidebarButtons() {
  return (
    <>
      <div className="flex items-center justify-between p-2">
        <button className="py-2 px-4 rounded-full bg-orange-500 text-white w-full">
          Lesen Teil 1
        </button>
      </div>

      <div className="flex items-center justify-between p-2">
        <button className="py-2 px-4 rounded-full border-2 border-black w-full">
          Lesen Teil 2
        </button>
      </div>
    </>
  );
}
export default function Lesen() {
  const [open, setOpen] = useState(false);

  const [progress, setProgress] = useState({
    teil1: 0,
    teil2: 0,
    teil3: 0,
    teil4: 0,
    teil5: 0,
  });

  useEffect(() => {
    const saved = localStorage.getItem("lesen-progress");
    if (saved) {
      setProgress(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "lesen-progress",
      JSON.stringify(progress)
    );
  }, [progress]);

  return (
    <>

      {/* Mobile */}
      <div className="md:hidden bg-gray-200 p-4">
        <button
          onClick={() => setOpen(!open)}
          className="w-full py-2 bg-orange-500 text-white rounded-full"
        >
          Lesen Teile auswählen
        </button>

        {open && (
          <div className="flex flex-col gap-2 mt-3">
            <SidebarButtons />
          </div>
        )}
      </div>

      <div className="flex flex-row">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-1/4 bg-gray-200 p-4">
          <h1 className="text-center text-xl font-bold mb-4">
            Tests und Übungen für Goethe B1 Lesen Prüfung
          </h1>

          <div className="flex flex-col gap-2">
            <SidebarButtons progress={progress} />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col p-4 gap-4 w-full md:w-3/4">
          <h1 className="text-xl font-bold">
            B1 Lesen Teil 1 Übungen
          </h1>

          {[
            {
              path: "/lesen/teil1/ubung1",
              title: "Die Macht der inneren und äußeren Bilder",
              subtitle: "Übung 1.1",
            },
            {
              path: "/lesen/teil1/ubung2",
              title: "Wenn Kaufen zur Belastung wird",
              subtitle: "Übung 1.2",
            },
            {
              path: "/lesen/teil1/ubung3",
              title:
                "Schönheitsnormen und der Wunsch nach Veränderung",
              subtitle: "Übung 1.3",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between border p-4 rounded-lg"
            >
              <Link to={item.path}>
                <div className="cursor-pointer hover:bg-gray-100 p-4 rounded-lg transition">
                  <p className="text-sm text-gray-500">
                    {item.subtitle}
                  </p>
                  <p className="font-bold">{item.title}</p>
                </div>
              </Link>

              {/* <ProgressCircle percent={progress.teil1} /> */}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function ProgressCircle({ percent:number }) {
  const radius = 40;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  const strokeDashoffset =
    circumference - (percent / 100) * circumference;

  return (
    <svg height={radius * 2} width={radius * 2}>
      <circle
        stroke="#e5e7eb"
        fill="transparent"
        strokeWidth={stroke}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />

      <circle
        stroke="#f97316"
        fill="transparent"
        strokeWidth={stroke}
        strokeDasharray={`${circumference} ${circumference}`}
        style={{ strokeDashoffset }}
        strokeLinecap="round"
        r={normalizedRadius}
        cx={radius}
        cy={radius}
        transform={`rotate(-90 ${radius} ${radius})`}
      />

      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        className="text-sm font-bold fill-gray-700"
      >
        {percent}%
      </text>
    </svg>
  );
}

