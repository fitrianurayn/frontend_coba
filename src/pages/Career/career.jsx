import { useState } from "react";
import LoginModal from "../popUp_login/login";

const inter = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
* { font-family: 'Inter', sans-serif; }`;

const kunjunganData = [
  {
    id: 1,
    nomorKunjungan: "KJG-2027-001",
    nama: "SMAN 16 SURABAYA",
    alamat: "Jl. Raya Prapen No.59, Panjang Jiwo, Kec. Tenggilis Mejoyo, Surabaya, Jawa Timur 60299",
    pic: "Salsabila shifaa fadillah",
    tanggal: "23 Maret 2027",
    peserta: "3/30",
    status: "Pending",
  },
  {
    id: 2,
    nomorKunjungan: "KJG-2027-002",
    nama: "SMAN 16 SURABAYA",
    alamat: "Jl. Raya Prapen No.59, Panjang Jiwo, Kec. Tenggilis Mejoyo, Surabaya, Jawa Timur 60299",
    pic: "Salsabila shifaa fadillah",
    tanggal: "23 Maret 2027",
    peserta: "3/30",
    status: "Disetujui",
  },
  {
    id: 3,
    nomorKunjungan: "KJG-2027-003",
    nama: "SMAN 16 SURABAYA",
    alamat: "Jl. Raya Prapen No.59, Panjang Jiwo, Kec. Tenggilis Mejoyo, Surabaya, Jawa Timur 60299",
    pic: "Salsabila shifaa fadillah",
    tanggal: "23 Maret 2027",
    peserta: "3/30",
    status: "Ditolak",
  },
  {
    id: 4,
    nomorKunjungan: "KJG-2027-004",
    nama: "SMAN 16 SURABAYA",
    alamat: "Jl. Raya Prapen No.59, Panjang Jiwo, Kec. Tenggilis Mejoyo, Surabaya, Jawa Timur 60299",
    pic: "Salsabila shifaa fadillah",
    tanggal: "23 Maret 2027",
    peserta: "3/30",
    status: "Pending",
  },
];

const statusConfig = {
  Pending:   { bg: "bg-yellow-300", text: "text-yellow-900", dot: "bg-yellow-600" },
  Disetujui: { bg: "bg-green-500",  text: "text-white",      dot: "bg-green-200" },
  Ditolak:   { bg: "bg-red-500",    text: "text-white",      dot: "bg-red-200"   },
};

export default function App() {
  // FIX: was "SEMUA" (uppercase) — tidak cocok dengan key "Semua"
  const [activeTab, setActiveTab] = useState("Semua");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const ITEMS_PER_PAGE = 10;

  const tabs = [
    { label: "Semua",     key: "Semua"     },
    { label: "Pending",   key: "Pending"   },
    { label: "Disetujui", key: "Disetujui" },
    { label: "Ditolak",   key: "Ditolak"   },
  ];

  const filtered =
    activeTab === "Semua"
      ? kunjunganData
      : kunjunganData.filter((d) => d.status === activeTab);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleTabChange = (key) => {
    setActiveTab(key);
    setCurrentPage(1);
  };

  const countOf = (key) =>
    key === "Semua"
      ? kunjunganData.length
      : kunjunganData.filter((d) => d.status === key).length;

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{inter}</style>


      {/* Hero */}
      <section className="bg-blue-900 text-white px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5 max-w-xl">
            Ajukan kunjungan<br />ke JTV sekarang!
          </h1>
          <p className="text-blue-200 text-sm leading-relaxed max-w-sm mb-8">
            Bawa rombonganmu untuk mengenal dunia broadcast secara langsung.
            Lihat proses produksi, studio siaran, dan teknologi media televisi terbesar di Jawa Timur.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setIsLoginOpen(true)}
              className="flex items-center gap-2 border border-white text-white hover:bg-white hover:text-blue-900 text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              Ajukan Kunjungan
            </button>
          </div>
        </div>
      </section>

      {/* List Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        {/* Tabs */}
        <div className="flex items-center gap-6 mb-6 text-sm font-semibold text-gray-400">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key)}
              className={`flex items-center gap-1.5 pb-1 border-b-2 transition-colors ${
                activeTab === tab.key
                  ? "text-gray-800 border-blue-900"
                  : "border-transparent hover:text-gray-600"
              }`}
            >
              {tab.label}
              <span
                className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${
                  activeTab === tab.key
                    ? "bg-blue-900 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {countOf(tab.key)}
              </span>
            </button>
          ))}
        </div>

        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-blue-900 tracking-tight uppercase">
            Daftar Kunjungan
          </h2>
          <span className="text-sm text-gray-400">Menampilkan {paginated.length} dari {filtered.length} kunjungan</span>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-4">
          {paginated.map((item) => {
            const cfg = statusConfig[item.status];
            return (
              <div
                key={item.id}
                className="bg-gray-100 border border-blue-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <span className="inline-block bg-blue-900 text-white text-xs font-black px-3 py-1 rounded-md tracking-widest font-mono mb-2">
                      {item.nomorKunjungan}
                    </span>
                    <h3 className="font-extrabold text-blue-900 text-base">{item.nama}</h3>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.alamat}</p>
                  </div>
                  <span
                    className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ml-4 ${cfg.bg} ${cfg.text}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}></span>
                    {item.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">PIC</p>
                    <p className="text-sm text-gray-700 font-medium">{item.pic}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Tanggal</p>
                    <p className="text-sm text-gray-700 font-bold">{item.tanggal}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Peserta</p>
                    <p className="text-sm text-gray-700 font-bold">{item.peserta}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg text-sm font-semibold border border-gray-200 text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-9 h-9 rounded-lg text-sm font-bold transition-colors ${
                  currentPage === page
                    ? "bg-blue-900 text-white shadow"
                    : "border border-gray-200 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-lg text-sm font-semibold border border-gray-200 text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              ›
            </button>
          </div>
        )}
      </section>

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={(user) => {
          setIsLoginOpen(false);
          console.log("Login berhasil:", user);
        }}
      />
    </div>
  );
}