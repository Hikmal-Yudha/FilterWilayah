import { useLoaderData, useSearchParams } from "react-router-dom";

type Province = {
  id: number;
  name: string;
};

type Regency = {
  id: number;
  name: string;
  province_id: number;
};

type District = {
  id: number;
  name: string;
  regency_id: number;
};

type LoaderData = {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
};

export async function loader(): Promise<LoaderData> {
  const res = await fetch("/data/indonesia_regions.json");
  return res.json();
}

export default function FilterPage() {
  const { provinces, regencies, districts } = useLoaderData() as LoaderData;

  const [searchParams, setSearchParams] = useSearchParams();

  const provinceId = Number(searchParams.get("province")) || "";
  const regencyId = Number(searchParams.get("regency")) || "";
  const districtId = Number(searchParams.get("district")) || "";

  const filteredRegencies = regencies.filter(
    (r) => r.province_id === provinceId,
  );

  const filteredDistricts = districts.filter((d) => d.regency_id === regencyId);

  const selectedProvince = provinces.find((p) => p.id === provinceId);
  const selectedRegency = regencies.find((r) => r.id === regencyId);
  const selectedDistrict = districts.find((d) => d.id === districtId);

  function updateParams(key: string, value: string) {
    const newParams = new URLSearchParams(searchParams);

    if (!value) {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }

    // Reset child ketika parent berubah
    if (key === "province") {
      newParams.delete("regency");
      newParams.delete("district");
    }

    if (key === "regency") {
      newParams.delete("district");
    }

    setSearchParams(newParams);
  }

  function handleReset() {
    setSearchParams({});
  }

  const ArrowDivider = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1}
      stroke="currentColor"
      className="w-5 h-5 text-gray-300"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 5v14m0 0-4-4m4 4 4-4"
      />
    </svg>
  );

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r px-8 py-10">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-blue-600 font-bold text-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-6"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM6.262 6.072a8.25 8.25 0 1 0 10.562-.766 4.5 4.5 0 0 1-1.318 1.357L14.25 7.5l.165.33a.809.809 0 0 1-1.086 1.085l-.604-.302a1.125 1.125 0 0 0-1.298.21l-.132.131c-.439.44-.439 1.152 0 1.591l.296.296c.256.257.622.374.98.314l1.17-.195c.323-.054.654.036.905.245l1.33 1.108c.32.267.46.694.358 1.1a8.7 8.7 0 0 1-2.288 4.04l-.723.724a1.125 1.125 0 0 1-1.298.21l-.153-.076a1.125 1.125 0 0 1-.622-1.006v-1.089c0-.298-.119-.585-.33-.796l-1.347-1.347a1.125 1.125 0 0 1-.21-1.298L9.75 12l-1.64-1.64a6 6 0 0 1-1.676-3.257l-.172-1.03Z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </div>
          <span className="font-semibold text-gray-800">
            Frontend Assessment
          </span>
        </div>

        <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-6">
          Filter Wilayah
        </h3>

        <div className="space-y-6">
          {/* Province */}
          {/* Province */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
              Provinsi
            </label>

            <div className="relative">
              {/* Hero Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z"
                />
              </svg>

              <select
                name="province"
                value={provinceId}
                onChange={(e) => updateParams("province", e.target.value)}
                className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3 text-sm
                 hover:border-blue-500
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 transition duration-200 bg-white"
              >
                <option value="">Pilih Provinsi</option>
                {provinces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Regency */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
              Kota / Kabupaten
            </label>

            <div className="relative group">
              {/* Hero Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 
                 text-gray-400 group-focus-within:text-blue-500 
                 transition pointer-events-none"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z"
                />
              </svg>

              <select
                name="regency"
                value={regencyId}
                disabled={!provinceId}
                onChange={(e) => updateParams("regency", e.target.value)}
                className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3 text-sm
                 hover:border-blue-500
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 transition duration-200 bg-white
                 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">Pilih Kota/Kabupaten</option>
                {filteredRegencies.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* District */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
              Kecamatan
            </label>

            <div className="relative group">
              {/* Hero Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 
                 text-gray-400 group-focus-within:text-blue-500 
                 transition pointer-events-none"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                />
              </svg>

              <select
                name="district"
                value={districtId}
                disabled={!regencyId}
                onChange={(e) => updateParams("district", e.target.value)}
                className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3 text-sm
                 hover:border-blue-500
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 transition duration-200 bg-white
                 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">Pilih Kecamatan</option>
                {filteredDistricts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="w-full flex items-center justify-center gap-2
             border border-blue-500 text-blue-600
             rounded-xl py-3 mt-6
             hover:bg-blue-50 hover:text-blue-700
             transition duration-200 font-medium group"
          >
            {/* Hero Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 transition group-hover:rotate-90 duration-300"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
            Reset
          </button>
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {/* Breadcrumb */}
        <header className="bg-[#F9FAFB] border-b border-gray-200 shadow-sm">
          <div className="px-12 h-16 flex items-center">
            <nav aria-label="breadcrumb" className="breadcrumb text-sm">
              <div className="flex items-center gap-3 text-gray-400">
                <button
                  onClick={() => setSearchParams({})}
                  className="hover:text-blue-600 transition"
                >
                  Indonesia
                </button>

                {selectedProvince && (
                  <>
                    <span className="text-gray-300">›</span>
                    <button
                      onClick={() =>
                        setSearchParams({
                          province: String(selectedProvince.id),
                        })
                      }
                      className={`transition ${
                        !selectedRegency
                          ? "text-blue-600 font-medium"
                          : "hover:text-blue-600"
                      }`}
                    >
                      {selectedProvince.name}
                    </button>
                  </>
                )}

                {selectedRegency && (
                  <>
                    <span className="text-gray-300">›</span>
                    <button
                      onClick={() =>
                        setSearchParams({
                          province: String(selectedProvince!.id),
                          regency: String(selectedRegency.id),
                        })
                      }
                      className={`transition ${
                        !selectedDistrict
                          ? "text-blue-600 font-medium"
                          : "hover:text-blue-600"
                      }`}
                    >
                      {selectedRegency.name}
                    </button>
                  </>
                )}

                {selectedDistrict && (
                  <>
                    <span className="text-gray-300">›</span>
                    <span className="text-blue-600 font-medium">
                      {selectedDistrict.name}
                    </span>
                  </>
                )}
              </div>
            </nav>
          </div>
        </header>

        {/* Main */}
        <main className="flex-1 flex flex-col items-center justify-center text-center px-12">
          {/* PROVINCE */}
          {selectedProvince && (
            <>
              <p className="text-xs tracking-widest uppercase text-blue-400 mb-3">
                Provinsi
              </p>
              <h1 className="text-6xl font-bold text-gray-900 mb-8">
                {selectedProvince.name}
              </h1>
            </>
          )}

          {/* ARROW 1 */}
          {selectedProvince && selectedRegency && (
            <div className="my-8 flex justify-center">
              <ArrowDivider />
            </div>
          )}

          {/* REGENCY */}
          {selectedRegency && (
            <>
              <p className="text-xs tracking-widest uppercase text-blue-400 mb-3">
                Kota / Kabupaten
              </p>
              <h2 className="text-4xl font-semibold text-gray-800 mb-8">
                {selectedRegency.name}
              </h2>
            </>
          )}

          {/* ARROW 2 */}
          {selectedRegency && selectedDistrict && (
            <div className="my-8 flex justify-center">
              <ArrowDivider />
            </div>
          )}

          {/* DISTRICT */}
          {selectedDistrict && (
            <>
              <p className="text-xs tracking-widest uppercase text-blue-400 mb-3">
                Kecamatan
              </p>
              <h3 className="text-2xl font-medium text-gray-700">
                {selectedDistrict.name}
              </h3>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
