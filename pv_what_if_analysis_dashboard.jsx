export default function PVWhatIfDashboard() {
  const cities = {
    Naples: 1500,
    Rome: 1450,
    Milan: 1250,
    Palermo: 1650,
    Turin: 1200,
  };

  const [city, setCity] = React.useState("Naples");
  const [energyPrice, setEnergyPrice] = React.useState(0.29);
  const [systemSize, setSystemSize] = React.useState(10);
  const [batterySize, setBatterySize] = React.useState(10);
  const [discountRate, setDiscountRate] = React.useState(3);

  const productivity = cities[city];
  const PR = 0.8;

  const annualProduction = systemSize * productivity * PR;

  const pvCost = systemSize * 1100;
  const batteryCost = batterySize * 700;
  const inverterCost = 2200;
  const bosCost = 2500;

  const totalCAPEX = pvCost + batteryCost + inverterCost + bosCost;

  const selfConsumption = batterySize > 0 ? 0.75 : 0.45;

  const annualSavings = annualProduction * selfConsumption * energyPrice;

  const payback = totalCAPEX / annualSavings;

  const annualizedCost = totalCAPEX / 25;
  const lcoe = annualizedCost / annualProduction;

  const co2Avoided = (annualProduction * 303.5) / 1000000;

  return (
    <div className="min-h-screen bg-black text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-5xl font-bold tracking-tight mb-3">
            WHAT-IF ANALYSIS
          </h1>
          <p className="text-zinc-400 text-lg">
            Industrial-style photovoltaic economic simulator
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT PANEL */}
          <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-6">INPUT PARAMETERS</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm text-zinc-400 mb-2">
                  City
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-zinc-800 rounded-xl p-3 text-white border border-zinc-700"
                >
                  {Object.keys(cities).map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">
                  Electricity Price: €{energyPrice.toFixed(2)}/kWh
                </label>
                <input
                  type="range"
                  min="0.15"
                  max="0.50"
                  step="0.01"
                  value={energyPrice}
                  onChange={(e) => setEnergyPrice(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">
                  PV System Size: {systemSize} kWp
                </label>
                <input
                  type="range"
                  min="3"
                  max="25"
                  step="1"
                  value={systemSize}
                  onChange={(e) => setSystemSize(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">
                  Battery Capacity: {batterySize} kWh
                </label>
                <input
                  type="range"
                  min="0"
                  max="40"
                  step="1"
                  value={batterySize}
                  onChange={(e) => setBatterySize(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">
                  Discount Rate: {discountRate}%
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={discountRate}
                  onChange={(e) => setDiscountRate(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* KPI DASHBOARD */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
              <p className="text-zinc-400 text-sm uppercase tracking-widest mb-2">
                CAPEX
              </p>
              <h2 className="text-5xl font-bold">
                €{Math.round(totalCAPEX).toLocaleString()}
              </h2>
            </div>

            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
              <p className="text-zinc-400 text-sm uppercase tracking-widest mb-2">
                Annual Production
              </p>
              <h2 className="text-5xl font-bold">
                {(annualProduction / 1000).toFixed(1)} MWh
              </h2>
            </div>

            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
              <p className="text-zinc-400 text-sm uppercase tracking-widest mb-2">
                Payback Time
              </p>
              <h2 className="text-5xl font-bold text-green-400">
                {payback.toFixed(1)} y
              </h2>
            </div>

            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
              <p className="text-zinc-400 text-sm uppercase tracking-widest mb-2">
                LCOE
              </p>
              <h2 className="text-5xl font-bold text-blue-400">
                €{lcoe.toFixed(2)}/kWh
              </h2>
            </div>

            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 md:col-span-2">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-zinc-400 text-sm uppercase tracking-widest mb-2">
                    Environmental Impact
                  </p>
                  <h2 className="text-4xl font-bold text-emerald-400">
                    {co2Avoided.toFixed(2)} tCO₂/year avoided
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                <div className="bg-zinc-800 rounded-2xl p-4">
                  <p className="text-zinc-500 text-xs uppercase">Productivity</p>
                  <p className="text-2xl font-semibold">{productivity}</p>
                  <p className="text-zinc-400 text-sm">kWh/kWp·y</p>
                </div>

                <div className="bg-zinc-800 rounded-2xl p-4">
                  <p className="text-zinc-500 text-xs uppercase">Self Consumption</p>
                  <p className="text-2xl font-semibold">{Math.round(selfConsumption * 100)}%</p>
                </div>

                <div className="bg-zinc-800 rounded-2xl p-4">
                  <p className="text-zinc-500 text-xs uppercase">Battery Cost</p>
                  <p className="text-2xl font-semibold">€{Math.round(batteryCost)}</p>
                </div>

                <div className="bg-zinc-800 rounded-2xl p-4">
                  <p className="text-zinc-500 text-xs uppercase">Annual Savings</p>
                  <p className="text-2xl font-semibold">€{Math.round(annualSavings)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 text-zinc-500 text-sm">
          Interactive photovoltaic economic simulator inspired by industrial energy assessment dashboards.
        </div>
      </div>
    </div>
  );
}
