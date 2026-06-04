import frameworkData from "./framework.json";
import { useState } from "react";

export default function FrameworkListSearchFilter() {
  /** 1. Inisialisasi State dalam bentuk Objek (Sesuai Gambar 2) **/
  const [dataForm, setDataForm] = useState({
    searchTerm: "",
    selectedTag: "",
    /* Kamu bisa tambah state lain di sini nanti! */
  });

  /** 2. Inisialisasi Handle Perubahan Nilai Input (Sesuai Gambar 2) **/
  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setDataForm({
      ...dataForm,
      [name]: value,
    });
  };

  /** 3. Deklarasi Logic Filtering menggunakan dataForm **/
  const _searchTerm = dataForm.searchTerm.toLowerCase();
  const filteredFrameworks = frameworkData.filter((framework) => {
    const matchesSearch =
      framework.name.toLowerCase().includes(_searchTerm) ||
      framework.description.toLowerCase().includes(_searchTerm);
    
    const matchesTag = dataForm.selectedTag 
      ? framework.tags.includes(dataForm.selectedTag) 
      : true;

    return matchesSearch && matchesTag;
  });

  const allTags = [...new Set(frameworkData.flatMap((f) => f.tags))];

  return (
    <div className="min-h-screen bg-[#fff5f8] text-[#8b5e6a] py-12 px-6 font-mono">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Bakery */}
        <header className="relative mb-12 text-center">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-pink-200/50 blur-[60px] rounded-full"></div>
          <h1 className="text-4xl font-black text-[#ff85a1] mb-2 tracking-tighter">
            ✨ Framework Expoler ✨
          </h1>
          <p className="text-[#b38a94] text-sm italic">
            Kodingan rapi, tampilan manis, hati pun senang! 🍬
          </p>
        </header>

        {/* Filter Section - Sesuai Best Practice 'name' attribute */}
        <div className="mb-12 flex flex-col md:flex-row gap-4 p-4 bg-white border-4 border-[#ffe3ec] rounded-[30px] shadow-[0_10px_0_#ffe3ec]">
          <div className="relative flex-grow">
            <input
              type="text"
              name="searchTerm" // Harus sesuai dengan key di dataForm
              value={dataForm.searchTerm}
              placeholder="Cari topping framework..."
              className="w-full pl-6 pr-4 py-3 bg-[#fff0f5] border-2 border-transparent focus:border-[#ffb3c6] rounded-[20px] transition-all outline-none text-[#8b5e6a] placeholder:text-[#d6a6b3]"
              onChange={handleChange}
            />
          </div>
          
          <div className="relative">
            <select
              name="selectedTag" // Harus sesuai dengan key di dataForm
              value={dataForm.selectedTag}
              className="px-6 py-3 bg-[#fff0f5] border-2 border-transparent focus:border-[#ffb3c6] rounded-[20px] outline-none cursor-pointer text-[#8b5e6a] font-bold appearance-none pr-10"
              onChange={handleChange}
            >
              <option value="">Semua Rasa 🍦</option>
              {allTags.map((tag) => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-xs">▼</div>
          </div>
        </div>

        {/* Grid Framework */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFrameworks.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white border-b-8 border-r-8 border-[#ffe3ec] rounded-[40px] p-8 hover:translate-y-1 hover:translate-x-1 transition-all duration-300 flex flex-col h-full shadow-sm"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 flex items-center justify-center bg-[#ffeaef] rounded-full text-2xl animate-bounce group-hover:animate-none">
                  🧁
                </div>
                <span className="text-[10px] font-black text-[#ff85a1] bg-[#fff0f5] px-3 py-1 rounded-full border border-[#ffc4d6]">
                  {item.details.releaseYear}
                </span>
              </div>

              <h2 className="text-2xl font-black text-[#ff758f] mb-2 uppercase">
                {item.name}
              </h2>
              <p className="text-[#a38089] text-sm leading-relaxed mb-6 font-medium">
                {item.description}
              </p>

              <div className="mt-auto pt-6 border-t-2 border-dashed border-[#ffe3ec]">
                 <p className="text-[10px] uppercase text-[#d6a6b3] font-bold tracking-widest">Master Chef:</p>
                 <p className="text-sm font-bold text-[#8b5e6a] mb-4">{item.details.developer}</p>
                 
                 <a
                  href={item.details.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full text-center py-3 bg-[#ffb3c6] text-white rounded-[20px] text-sm font-bold hover:bg-[#ff85a1] transition-all shadow-[0_4px_0_#ff758f] active:shadow-none active:translate-y-1"
                >
                  Buka Resep 📖
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredFrameworks.length === 0 && (
          <div className="text-center py-20 bg-white/50 rounded-[40px] border-4 border-dashed border-[#ffe3ec]">
            <span className="text-6xl block mb-4 animate-pulse">😿</span>
            <p className="text-[#d6a6b3] text-lg font-bold italic">Duh, adonannya nggak ketemu...</p>
          </div>
        )}
      </div>
    </div>
  );
}