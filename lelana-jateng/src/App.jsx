import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Search,
  Bookmark,
  BookmarkCheck,
  Trash2,
  Copy,
  Check,
  Send,
  ArrowDown,
  ArrowRight,
  X,
  MapPin,
  ExternalLink,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Music
} from "lucide-react";

import {
  CATEGORIES,
  JAVANESE_TRACKS,
  REGIONS,
  SPOTS_DATA,
  INITIAL_GUEST_NOTES
} from "./data/siteData";
import "./App.css";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedRegion, setSelectedRegion] = useState("Semua Wilayah");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedIds, setSavedIds] = useState(["sikunir", "kopi-ampirono"]);
  const [activeSpot, setActiveSpot] = useState(null);
  const [copiedPlan, setCopiedPlan] = useState(false);

  const [showWelcomeGate, setShowWelcomeGate] = useState(true);
  const [windowOpenAnim, setWindowOpenAnim] = useState(false);

  // Tab Tampilan Utama (Katalog vs Peta Interaktif Jateng)
  const [activeTab, setActiveTab] = useState("katalog");
  const [mapZoomRegion, setMapZoomRegion] = useState("Semua Wilayah");

  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioCtxRef = useRef(null);
  const stepRef = useRef(0);

  const [notesList, setNotesList] = useState(INITIAL_GUEST_NOTES);
  const [guestName, setGuestName] = useState("");
  const [travelStyle, setTravelStyle] = useState("Wisata Alam");
  const [guestNote, setGuestNote] = useState("");
  const [noteSubmitted, setNoteSubmitted] = useState(false);

  // Filter daftar destinasi berdasarkan kategori, wilayah, dan kata kunci
  const filteredSpots = useMemo(() => {
    return SPOTS_DATA.filter((spot) => {
      const matchCat =
        selectedCategory === "Semua" || spot.category === selectedCategory;
      const matchReg =
        selectedRegion === "Semua Wilayah" || spot.region === selectedRegion;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        spot.name.toLowerCase().includes(q) ||
        spot.region.toLowerCase().includes(q) ||
        spot.summary.toLowerCase().includes(q) ||
        spot.mustTry.toLowerCase().includes(q);
      return matchCat && matchReg && matchSearch;
    });
  }, [selectedCategory, selectedRegion, searchQuery]);

  // Daftar destinasi yang disimpan ke rencana perjalanan
  const savedSpots = useMemo(() => {
    return SPOTS_DATA.filter((spot) => savedIds.includes(spot.id));
  }, [savedIds]);

  // Total estimasi biaya dari destinasi tersimpan
  const totalEstimatedCost = useMemo(() => {
    return savedSpots.reduce((acc, item) => acc + (Number(item.cost) || 0), 0);
  }, [savedSpots]);

  const toggleSaveSpot = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const getGoogleMapsUrl = (spot) => {
    const query = encodeURIComponent(`${spot.name}, ${spot.region}, Jawa Tengah`);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
  };

  const getGoogleMapsEmbedUrl = (spot) => {
    const query = encodeURIComponent(`${spot.name}, ${spot.region}, Jawa Tengah`);
    return `https://maps.google.com/maps?q=${query}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  };

  const handleCopyItinerary = () => {
    if (savedSpots.length === 0) return;
    const lines = [
      "RENCANA PERJALANAN — LELANA JAWA TENGAH",
      "----------------------------------------",
      ...savedSpots.map(
        (s, idx) =>
          `${idx + 1}. ${s.name} (${s.region}) — ${s.costLabel} | Waktu ideal: ${s.bestTime}\n   Maps: ${getGoogleMapsUrl(s)}`
      ),
      "----------------------------------------",
      `Estimasi Total: Rp ${totalEstimatedCost.toLocaleString("id-ID")}`
    ];
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines.join("\n")).catch(() => {});
    }
    setCopiedPlan(true);
    setTimeout(() => setCopiedPlan(false), 2500);
  };

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    const cleanMsg = guestNote.trim();
    if (!cleanMsg) return;
    const newEntry = {
      id: `note-${Date.now()}`,
      name: guestName.trim() || "Pelancong Anonim",
      style: travelStyle,
      message: cleanMsg
    };
    setNotesList((prev) => [newEntry, ...prev]);
    setGuestName("");
    setGuestNote("");
    setNoteSubmitted(true);
    setTimeout(() => setNoteSubmitted(false), 4000);
  };

  // Sintesis nada gamelan Slendro & Pelog menggunakan Web Audio API
  const triggerGamelanNote = (freq, isGong = false, isKempul = false) => {
    if (isMuted) return;
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      const overtoneGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2.01, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.4);

      overtoneGain.gain.setValueAtTime(0.001, now);
      overtoneGain.gain.exponentialRampToValueAtTime(0.018, now + 0.015);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.55);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      gain.connect(ctx.destination);
      overtoneGain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 1.45);
      overtone.stop(now + 0.6);

      if (isGong || isKempul) {
        const gongOsc = ctx.createOscillator();
        const gongGain = ctx.createGain();
        gongOsc.type = "sine";
        gongOsc.frequency.setValueAtTime(isGong ? freq / 4 : freq / 2, now);

        gongGain.gain.setValueAtTime(0.001, now);
        gongGain.gain.exponentialRampToValueAtTime(isGong ? 0.13 : 0.07, now + 0.06);
        gongGain.gain.exponentialRampToValueAtTime(0.0008, now + (isGong ? 3.2 : 1.8));

        gongOsc.connect(gongGain);
        gongGain.connect(ctx.destination);
        gongOsc.start(now);
        gongOsc.stop(now + (isGong ? 3.3 : 1.9));
      }
    } catch (err) {
      console.warn("Web Audio API tidak tersedia:", err);
    }
  };

  useEffect(() => {
    if (!isPlayingMusic) return;
    const tracks = Array.isArray(JAVANESE_TRACKS) && JAVANESE_TRACKS.length > 0 ? JAVANESE_TRACKS : null;
    if (!tracks) return;

    const safeIdx = Math.abs(Number(currentTrackIdx) || 0) % tracks.length;
    const track = tracks[safeIdx];
    const scale = Array.isArray(track?.scale) && track.scale.length > 0
      ? track.scale
      : [220.0, 261.63, 293.66, 329.63, 392.0, 440.0];
    const pattern = Array.isArray(track?.pattern) && track.pattern.length > 0
      ? track.pattern
      : [0, 1, 2, 3, 4, 5, 3, 0];
    const tempoMs = typeof track?.tempoMs === "number" && track.tempoMs >= 120 ? track.tempoMs : 400;

    const playStep = () => {
      try {
        const idx = stepRef.current % pattern.length;
        const rawNoteIdx = Number(pattern[idx]) || 0;
        const noteIndex = Math.abs(rawNoteIdx) % scale.length;
        const freq = scale[noteIndex];
        const isGong = idx === pattern.length - 1;
        const isKempul = idx === Math.floor(pattern.length / 2);
        if (typeof freq === "number" && Number.isFinite(freq)) {
          triggerGamelanNote(freq, isGong, isKempul);
        }
        stepRef.current += 1;
      } catch (err) {
        console.error("Gamelan step playback error:", err);
      }
    };

    playStep();
    const timer = setInterval(playStep, tempoMs);
    return () => clearInterval(timer);
  }, [isPlayingMusic, currentTrackIdx, isMuted]);

  const handleEnterWithMusic = () => {
    setShowWelcomeGate(false);
    setWindowOpenAnim(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setWindowOpenAnim(true);
      });
    });
    setIsPlayingMusic(true);
  };

  const handleEnterSilent = () => {
    setShowWelcomeGate(false);
    setWindowOpenAnim(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setWindowOpenAnim(true);
      });
    });
    setIsPlayingMusic(false);
  };

  const replayPageWindowAnimation = () => {
    setWindowOpenAnim(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setWindowOpenAnim(true);
      });
    });
  };

  // Menutup modal detail maupun jendela sambutan dengan tombol Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (activeSpot) setActiveSpot(null);
        else if (showWelcomeGate) handleEnterSilent();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSpot, showWelcomeGate]);

  return (
    <div
      id="top"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      className="min-h-screen bg-[#F5F0E6] text-[#161514] selection:bg-[#C4A574]/30 selection:text-[#161514] antialiased"
    >


      {/* Animasi Daun Jendela Halaman Utama */}
      {!showWelcomeGate && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-30 pointer-events-none flex transition-opacity duration-500 ${
            windowOpenAnim ? "opacity-0" : "opacity-100"
          }`}
        >
          <div
            className={`page-casement-left w-1/2 h-full bg-[#161514] border-r-2 border-[#C4A574]/60 shadow-2xl relative flex items-center justify-end pr-6 ${
              windowOpenAnim ? "is-open" : ""
            }`}
          >
            <div className="w-2 h-14 border border-[#C4A574]/50 bg-[#1D1B19]" />
          </div>
          <div
            className={`page-casement-right w-1/2 h-full bg-[#161514] border-l-2 border-[#C4A574]/60 shadow-2xl relative flex items-center justify-start pl-6 ${
              windowOpenAnim ? "is-open" : ""
            }`}
          >
            <div className="w-2 h-14 border border-[#C4A574]/50 bg-[#1D1B19]" />
          </div>
        </div>
      )}

      {/* Jendela Sambutan */}
      {showWelcomeGate && (
        <div
          onClick={handleEnterSilent}
          className="fixed inset-0 z-50 bg-[#161514]/88 backdrop-blur-md text-[#F5F0E6] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full border border-[#C4A574]/40 bg-[#161514] shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-3.5 border-b border-[#F5F0E6]/12 flex items-center justify-between bg-[#1D1B19]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C4A574]" />
                <span className="text-[10px] tracking-[0.28em] uppercase text-[#C4A574]">
                  Jendela Sambutan • Lelana Jateng
                </span>
              </div>
              <button
                type="button"
                onClick={handleEnterSilent}
                aria-label="Tutup jendela sambutan"
                className="p-1 text-[#F5F0E6]/60 hover:text-[#C4A574] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-7 sm:p-10 text-center">
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#F5F0E6]/50 mb-3">
                Sugeng Rawuh Ing Jantung Jawa
              </div>
              <h2
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-3xl sm:text-5xl font-normal leading-tight text-[#F5F0E6]"
              >
                Selamat Datang di{" "}
                <span className="italic text-[#C4A574] block mt-1">
                  Lelana Jawa Tengah
                </span>
              </h2>
              <p className="mt-4 text-xs sm:text-sm text-[#F5F0E6]/75 font-light leading-relaxed max-w-md mx-auto">
                Temukan {SPOTS_DATA.length} kurasi wisata alam pegunungan, pesisir
                tenang, serta kedai kopi dan ruang singgah lokal lengkap dengan
                peta Google Maps.
              </p>

              <div className="mt-7 space-y-3">
                <button
                  type="button"
                  onClick={handleEnterWithMusic}
                  className="w-full py-3.5 px-6 bg-[#C4A574] hover:bg-[#F5F0E6] text-[#161514] text-[11px] tracking-[0.22em] uppercase font-medium transition-colors flex items-center justify-center gap-2.5"
                >
                  <Music className="w-3.5 h-3.5" />
                  <span>Masuk &amp; Putar Gamelan</span>
                </button>

                <button
                  type="button"
                  onClick={handleEnterSilent}
                  className="w-full py-2.5 px-6 border border-[#F5F0E6]/20 hover:border-[#C4A574] text-[#F5F0E6]/70 hover:text-[#F5F0E6] text-[10px] tracking-[0.22em] uppercase transition-colors flex items-center justify-center gap-2"
                >
                  <span>Masuk Tanpa Musik</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header & Hero */}
      <header className="relative min-h-[92vh] w-full flex flex-col justify-between bg-[#161514] text-[#F5F0E6] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1920&q=85"
          alt="Kabut pagi dataran tinggi Jawa Tengah"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#161514]/70 via-[#161514]/50 to-[#161514]/90" />

        <nav className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-10 pt-8 pb-6 flex items-center justify-between gap-4 border-b border-[#F5F0E6]/12">
          <a
            href="#top"
            className="text-[11px] tracking-[0.28em] uppercase text-[#F5F0E6]/90 hover:text-[#C4A574] transition-colors shrink-0"
          >
            Lelana Jateng
          </a>

          <div className="hidden lg:flex items-center gap-7 text-[11px] tracking-[0.2em] uppercase text-[#F5F0E6]/70">
            <a href="#filosofi" className="hover:text-[#F5F0E6] transition-colors whitespace-nowrap">
              01 / Pengantar
            </a>
            <a href="#kurasi" className="hover:text-[#F5F0E6] transition-colors whitespace-nowrap">
              02 / Kurasi Tempat
            </a>
            <a href="#rencana" className="hover:text-[#F5F0E6] transition-colors whitespace-nowrap">
              03 / Rencana &amp; Catatan
            </a>
            <a href="#buku-tamu" className="hover:text-[#F5F0E6] transition-colors whitespace-nowrap">
              04 / Buku Pelancong
            </a>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={replayPageWindowAnimation}
              className="hidden md:inline-block text-[10px] tracking-[0.22em] uppercase text-[#F5F0E6]/65 hover:text-[#C4A574] transition-colors whitespace-nowrap"
            >
              Buka Jendela
            </button>
            <button
              type="button"
              onClick={() => setShowWelcomeGate(true)}
              className="hidden sm:inline-block text-[10px] tracking-[0.22em] uppercase text-[#F5F0E6]/65 hover:text-[#C4A574] transition-colors whitespace-nowrap"
            >
              Sambutan
            </button>
            <a
              href="#rencana"
              className="text-[11px] tracking-[0.22em] uppercase text-[#C4A574] hover:text-[#F5F0E6] transition-colors whitespace-nowrap"
            >
              Rencana ({savedIds.length})
            </a>
          </div>
        </nav>

        <div className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-10 my-auto py-16">
          <div className="flex items-center gap-3 text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#C4A574] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C4A574]" />
            <span>Panduan Wisata &amp; Ruang Singgah Jawa Tengah</span>
          </div>

          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-normal leading-[0.94] tracking-tight text-[#F5F0E6] max-w-4xl"
          >
            Lelana
            <span className="block italic font-normal text-[#C4A574] mt-1">
              Jawa Tengah
            </span>
          </h1>

          <p className="mt-8 text-sm sm:text-base text-[#F5F0E6]/75 font-light max-w-md leading-relaxed">
            Kurasi jujur lanskap alam pegunungan, pesisir tenang, villa, serta kedai kopi dan kuliner khas Jawa Tengah.
          </p>

          <div className="mt-12 pt-8 border-t border-[#F5F0E6]/15 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setActiveTab("katalog")}
                className={`px-5 py-2.5 text-[10px] tracking-[0.22em] uppercase transition-colors border ${
                  activeTab === "katalog"
                    ? "bg-[#C4A574] border-[#C4A574] text-[#161514] font-medium"
                    : "border-[#F5F0E6]/25 text-[#F5F0E6] hover:border-[#C4A574]"
                }`}
              >
                Katalog Destinasi ({SPOTS_DATA.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("peta")}
                className={`px-5 py-2.5 text-[10px] tracking-[0.22em] uppercase transition-colors border ${
                  activeTab === "peta"
                    ? "bg-[#C4A574] border-[#C4A574] text-[#161514] font-medium"
                    : "border-[#F5F0E6]/25 text-[#F5F0E6] hover:border-[#C4A574]"
                }`}
              >
                Peta Interaktif Jateng 🗺️
              </button>
            </div>

            <div className="text-right">
              <span
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="block text-2xl sm:text-3xl italic text-[#F5F0E6]/85 leading-none"
              >
                LJ
              </span>
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#C4A574]">
                JATENG • {SPOTS_DATA.length} SPOT
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 01 / Pengantar Perjalanan */}
      {/* 02 / Kurasi Pilihan / Peta Interaktif Jawa Tengah */}
      <section id="kurasi" className="bg-[#161514] text-[#F5F0E6] py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#F5F0E6]/12">
            <div>
              <div className="text-[10px] tracking-[0.28em] uppercase text-[#C4A574] mb-3">
                02 / {activeTab === "peta" ? "Peta Wilayah Jawa Tengah" : "Kurasi Pilihan"}
              </div>
              <h2
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-4xl sm:text-5xl md:text-6xl font-normal leading-tight text-[#F5F0E6]"
              >
                {activeTab === "peta" ? (
                  <>Jelajah Peta <span className="italic text-[#C4A574]">Jawa Tengah</span></>
                ) : (
                  <>Simpan <span className="italic text-[#C4A574]">destinasinya</span></>
                )}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab("katalog")}
                className={`px-4 py-2 text-[10px] tracking-[0.2em] uppercase border transition-colors ${
                  activeTab === "katalog"
                    ? "border-[#C4A574] text-[#C4A574] bg-[#C4A574]/10"
                    : "border-[#F5F0E6]/20 text-[#F5F0E6]/60 hover:text-[#F5F0E6]"
                }`}
              >
                Mode Katalog
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("peta")}
                className={`px-4 py-2 text-[10px] tracking-[0.2em] uppercase border transition-colors ${
                  activeTab === "peta"
                    ? "border-[#C4A574] text-[#C4A574] bg-[#C4A574]/10"
                    : "border-[#F5F0E6]/20 text-[#F5F0E6]/60 hover:text-[#F5F0E6]"
                }`}
              >
                Peta Interaktif 📍
              </button>
            </div>
          </div>

          {activeTab === "peta" ? (
            <div className="py-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 bg-[#1D1B19] p-4 border border-[#F5F0E6]/15">
                <div>
                  <span className="text-[10px] tracking-[0.24em] uppercase text-[#C4A574] block mb-1">
                    Filter Wilayah pada Peta
                  </span>
                  <p className="text-xs text-[#F5F0E6]/70 font-light">
                    Pilih wilayah untuk memfokuskan sebaran titik destinasi di Jawa Tengah.
                  </p>
                </div>
                <select
                  value={mapZoomRegion}
                  onChange={(e) => setMapZoomRegion(e.target.value)}
                  className="bg-[#161514] border border-[#F5F0E6]/30 focus:border-[#C4A574] px-4 py-2 text-xs text-[#F5F0E6] focus:outline-none"
                >
                  {REGIONS.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg} ({reg === "Semua Wilayah" ? SPOTS_DATA.length : SPOTS_DATA.filter(s => s.region === reg).length} Spot)
                    </option>
                  ))}
                </select>
              </div>

              {/* Tampilan Visual Peta Interaktif Jawa Tengah */}
              <div className="relative w-full h-[540px] bg-[#1A1816] border border-[#C4A574]/30 overflow-hidden flex flex-col items-center justify-center p-6 shadow-2xl">
                {/* Latar Belakang Garis Peta Provinsi & Topografi */}
                <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#C4A574_1px,transparent_1px)] [background-size:24px_24px]" />
                <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                  <span style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-9xl tracking-[0.3em] font-bold text-[#C4A574]">
                    JAWA TENGAH
                  </span>
                </div>

                <div className="absolute top-4 left-4 z-10 bg-[#161514]/90 border border-[#F5F0E6]/20 px-3 py-2 text-[10px] tracking-[0.2em] uppercase text-[#C4A574]">
                  🗺️ Peta Interaktif • Menampilkan {mapZoomRegion === "Semua Wilayah" ? SPOTS_DATA.length : SPOTS_DATA.filter(s => s.region === mapZoomRegion).length} Destinasi
                </div>

                <div className="relative z-10 w-full h-full flex flex-wrap items-center justify-center gap-4 p-8 overflow-y-auto">
                  {SPOTS_DATA.filter(spot => mapZoomRegion === "Semua Wilayah" || spot.region === mapZoomRegion).map((spot) => {
                    const isSaved = savedIds.includes(spot.id);
                    return (
                      <div
                        key={spot.id}
                        onClick={() => setActiveSpot(spot)}
                        className="group relative bg-[#161514] border border-[#C4A574]/40 hover:border-[#C4A574] p-3.5 max-w-[240px] cursor-pointer transition-all hover:-translate-y-1 shadow-lg"
                      >
                        <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-[#C4A574] mb-1.5">
                          <span className="truncate max-w-[140px]">{spot.region}</span>
                          {isSaved && <span className="w-1.5 h-1.5 rounded-full bg-[#C4A574]" />}
                        </div>
                        <div className="font-editorial text-lg text-[#F5F0E6] group-hover:text-[#C4A574] transition-colors leading-tight truncate">
                          {spot.name}
                        </div>
                        <div className="mt-2 text-[10px] text-[#F5F0E6]/60 flex items-center justify-between">
                          <span>{spot.category}</span>
                          <span className="text-[#C4A574] underline">Lihat Detail →</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="absolute bottom-4 right-4 z-10 text-[9px] tracking-[0.2em] uppercase text-[#F5F0E6]/40">
                  Klik kartu untuk rute &amp; Google Maps
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="py-6 border-b border-[#F5F0E6]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                  {CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`pb-1.5 text-[11px] tracking-[0.22em] uppercase transition-colors border-b ${
                          active
                            ? "border-[#C4A574] text-[#C4A574]"
                            : "border-transparent text-[#F5F0E6]/55 hover:text-[#F5F0E6]"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[10px] tracking-[0.22em] uppercase text-[#F5F0E6]/45">
                    Wilayah:
                  </span>
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="bg-[#161514] border border-[#F5F0E6]/20 focus:border-[#C4A574] px-3 py-1.5 text-xs text-[#F5F0E6] focus:outline-none"
                  >
                    {REGIONS.map((reg) => (
                      <option key={reg} value={reg}>
                        {reg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {filteredSpots.length === 0 ? (
                <div className="py-20 text-center border-b border-[#F5F0E6]/12">
                  <p
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-2xl italic text-[#F5F0E6]/70"
                  >
                    Tidak ada destinasi yang sesuai dengan pencarianmu.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("Semua");
                      setSelectedRegion("Semua Wilayah");
                      setSearchQuery("");
                    }}
                    className="mt-4 px-5 py-2 border border-[#C4A574] text-[10px] tracking-[0.22em] uppercase text-[#C4A574] hover:bg-[#C4A574] hover:text-[#161514] transition-colors"
                  >
                    Atur Ulang Filter
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-[#F5F0E6]/12">
                  {filteredSpots.map((spot, idx) => {
                    const isSaved = savedIds.includes(spot.id);
                    return (
                      <article
                        key={spot.id}
                        className="border-r border-b border-[#F5F0E6]/12 p-6 sm:p-8 flex flex-col justify-between group hover:bg-[#F5F0E6]/[0.02] transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#C4A574] mb-4">
                            <span>
                              {String(idx + 1).padStart(2, "0")} / {spot.region}
                            </span>
                            <span className="text-[#F5F0E6]/45">{spot.category}</span>
                          </div>

                          <div
                            onClick={() => setActiveSpot(spot)}
                            className="aspect-[16/10] w-full overflow-hidden bg-[#22201E] mb-6 cursor-pointer"
                          >
                            <img
                              src={spot.image}
                              alt={spot.name}
                              className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                            />
                          </div>

                          <h3
                            onClick={() => setActiveSpot(spot)}
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            className="text-2xl sm:text-3xl font-normal text-[#F5F0E6] group-hover:text-[#C4A574] transition-colors cursor-pointer leading-snug"
                          >
                            {spot.name}
                          </h3>

                          <p className="mt-2.5 text-xs sm:text-[13px] text-[#F5F0E6]/65 font-light leading-relaxed line-clamp-2">
                            {spot.summary}
                          </p>
                        </div>

                        <div className="mt-6 pt-5 border-t border-[#F5F0E6]/10 flex items-center justify-between gap-3">
                          <div className="text-[11px] text-[#F5F0E6]/55 font-light">
                            <span className="block text-[9px] tracking-[0.2em] uppercase text-[#F5F0E6]/35">
                              Estimasi
                            </span>
                            {spot.costLabel}
                          </div>

                          <div className="flex items-center gap-2">
                            <a
                              href={getGoogleMapsUrl(spot)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`Buka ${spot.name} di Google Maps`}
                              aria-label={`Buka ${spot.name} di Google Maps`}
                              className="p-2 border border-[#F5F0E6]/20 text-[#F5F0E6]/65 hover:border-[#C4A574] hover:text-[#C4A574] transition-colors"
                            >
                              <MapPin className="w-3.5 h-3.5" />
                            </a>

                            <button
                              type="button"
                              onClick={() => toggleSaveSpot(spot.id)}
                              aria-label={isSaved ? "Hapus dari rencana" : "Simpan ke rencana"}
                              className={`p-2 border transition-colors ${
                                isSaved
                                  ? "border-[#C4A574] bg-[#C4A574] text-[#161514]"
                                  : "border-[#F5F0E6]/20 text-[#F5F0E6]/65 hover:border-[#C4A574] hover:text-[#C4A574]"
                              }`}
                            >
                              {isSaved ? (
                                <BookmarkCheck className="w-3.5 h-3.5" />
                              ) : (
                                <Bookmark className="w-3.5 h-3.5" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setActiveSpot(spot)}
                              className="px-3.5 py-2 border border-[#F5F0E6]/20 hover:border-[#C4A574] text-[10px] tracking-[0.2em] uppercase text-[#F5F0E6] hover:text-[#C4A574] transition-colors"
                            >
                              Rute &amp; Maps
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 03 / Rencana & Catatan */}
      <section
        id="rencana"
        className="max-w-6xl mx-auto px-6 sm:px-10 py-20 sm:py-28 border-b border-[#161514]/12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="text-[10px] tracking-[0.28em] uppercase text-[#8C7047] mb-3">
              03 / Rencana &amp; Catatan
            </div>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-4xl sm:text-5xl font-normal leading-[1.06] text-[#161514]"
            >
              Rencana <span className="italic text-[#8C7047]">perjalananmu.</span>
            </h2>
            <p className="mt-4 text-sm text-[#161514]/70 font-light leading-relaxed">
              Simpan destinasi wisata alam maupun kedai kopi dari katalog di atas
              untuk menyusun itinerary singkat beserta perkiraan biaya masuk/jajan.
            </p>

            <div className="mt-8 border-t border-[#161514]/15">
              {savedSpots.length === 0 ? (
                <div className="py-10 text-sm text-[#161514]/55 font-light italic">
                  Belum ada destinasi tersimpan. Klik ikon penanda pada kartu
                  destinasi untuk menambahkannya ke sini.
                </div>
              ) : (
                <ul className="divide-y divide-[#161514]/12">
                  {savedSpots.map((item, idx) => (
                    <li
                      key={item.id}
                      className="py-4 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] tracking-[0.2em] uppercase text-[#8C7047]">
                          0{idx + 1} • {item.region}
                        </span>
                        <div
                          style={{ fontFamily: "'Cormorant Garamond', serif" }}
                          className="text-xl text-[#161514] truncate"
                        >
                          {item.name}
                        </div>
                        <span className="text-xs text-[#161514]/55 font-light">
                          {item.costLabel} • {item.bestTime}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={getGoogleMapsUrl(item)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Buka di Google Maps"
                          className="p-1.5 border border-[#161514]/20 text-[#161514]/75 hover:border-[#161514] hover:text-[#161514] transition-colors"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setActiveSpot(item)}
                          className="px-2.5 py-1.5 border border-[#161514]/20 text-[10px] tracking-[0.16em] uppercase hover:border-[#161514] transition-colors"
                        >
                          Detail
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSaveSpot(item.id)}
                          aria-label="Hapus item"
                          className="p-1.5 text-[#161514]/45 hover:text-[#161514] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {savedSpots.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#161514] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-[10px] tracking-[0.22em] uppercase text-[#161514]/55">
                    Estimasi Total ({savedSpots.length} Spot)
                  </span>
                  <span
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-2xl sm:text-3xl text-[#161514]"
                  >
                    Rp {totalEstimatedCost.toLocaleString("id-ID")}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyItinerary}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#161514] text-[#F5F0E6] hover:bg-[#8C7047] text-[10px] tracking-[0.22em] uppercase transition-colors"
                >
                  {copiedPlan ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C4A574]" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Rencana</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 lg:pl-8 lg:border-l lg:border-[#161514]/12">
            <form onSubmit={handleNoteSubmit} className="space-y-7">
              <div>
                <label className="block text-[10px] tracking-[0.24em] uppercase text-[#161514]/60 mb-2">
                  Nama Pelancong
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Tulis namamu..."
                  className="w-full bg-transparent border-b border-[#161514]/25 focus:border-[#161514] py-2.5 text-lg text-[#161514] placeholder-[#161514]/35 focus:outline-none font-light"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.24em] uppercase text-[#161514]/60 mb-3">
                  Gaya Perjalanan Favorit
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {["Wisata Alam", "Ngopi & Santai"].map((style) => {
                    const selected = travelStyle === style;
                    return (
                      <button
                        key={style}
                        type="button"
                        onClick={() => setTravelStyle(style)}
                        className={`py-3 px-4 border text-xs tracking-wide flex items-center justify-center gap-2 transition-colors ${
                          selected
                            ? "border-[#161514] bg-[#161514]/[0.05] text-[#161514] font-medium"
                            : "border-[#161514]/20 text-[#161514]/60 hover:border-[#161514]/50"
                        }`}
                      >
                        {selected && <Check className="w-3.5 h-3.5 text-[#8C7047]" />}
                        <span>{style}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.24em] uppercase text-[#161514]/60 mb-2">
                  Rekomendasi Spot / Catatan Singgah
                </label>
                <textarea
                  rows={3}
                  value={guestNote}
                  onChange={(e) => setGuestNote(e.target.value)}
                  placeholder="Bagikan pengalaman atau rekomendasi sudut Jawa Tengah favoritmu..."
                  className="w-full bg-transparent border-b border-[#161514]/25 focus:border-[#161514] py-2 text-sm sm:text-base text-[#161514] placeholder-[#161514]/35 focus:outline-none font-light resize-none"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#161514] text-[#F5F0E6] hover:bg-[#8C7047] text-xs tracking-[0.2em] uppercase transition-colors"
                >
                  <span>Kirim catatan</span>
                  <Send className="w-3.5 h-3.5" />
                </button>

                {noteSubmitted && (
                  <p className="mt-3 text-xs text-[#8C7047] font-light">
                    Terima kasih, catatan perjalananmu telah ditambahkan ke buku
                    pelancong.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 04 / Buku Pelancong */}
      <section id="buku-tamu" className="py-20 sm:py-28 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          <div className="text-[10px] tracking-[0.28em] uppercase text-[#8C7047] mb-3">
            04 / Buku Pelancong
          </div>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.06] text-[#161514] max-w-xl"
          >
            Jejak cerita dari{" "}
            <span className="italic text-[#8C7047]">para penjelajah.</span>
          </h2>
        </div>

        <div className="relative mt-14 border-t border-[#161514]/15 pt-10">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#F5F0E6] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#F5F0E6] to-transparent z-10" />

          <div className="animate-notes-marquee gap-8 px-4">
            {[...notesList, ...notesList].map((entry, idx) => (
              <blockquote
                key={`${entry.id}-${idx}`}
                className="w-[300px] sm:w-[370px] shrink-0 flex flex-col justify-between pb-6 border-b border-[#161514]/15 select-none"
              >
                <p
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-xl sm:text-2xl italic text-[#161514]/90 leading-relaxed"
                >
                  “{entry.message}”
                </p>
                <footer className="mt-6 pt-3 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#8C7047]">
                  <span>{entry.name}</span>
                  <span className="text-[#161514]/45">{entry.style}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#161514] text-[#F5F0E6]/60 py-12 px-6 sm:px-10 border-t border-[#F5F0E6]/10 pb-24 sm:pb-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.22em] uppercase">
          <span className="text-[#F5F0E6]">Lelana Jateng</span>
          <span>Kurasi Wisata Alam &amp; Ruang Singgah Jawa Tengah</span>
          <a href="#top" className="text-[#C4A574] hover:text-[#F5F0E6] transition-colors">
            Kembali ke Atas ↑
          </a>
        </div>
      </footer>

      {/* Pemutar Gending Jawa Tengah */}
      {!showWelcomeGate && (
        <div className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-40 bg-[#161514]/95 backdrop-blur-md border border-[#C4A574]/40 text-[#F5F0E6] px-4 py-3 shadow-2xl flex items-center gap-3 max-w-[92vw]">
          <button
            type="button"
            onClick={() => setIsPlayingMusic((prev) => !prev)}
            aria-label={isPlayingMusic ? "Jeda Gamelan" : "Putar Gamelan"}
            className="w-9 h-9 bg-[#C4A574] hover:bg-[#F5F0E6] text-[#161514] flex items-center justify-center shrink-0 transition-colors"
          >
            {isPlayingMusic ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5 ml-0.5" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[9px] tracking-[0.24em] uppercase text-[#C4A574]">
                Gending Jateng
              </span>
              {isPlayingMusic && !isMuted && (
                <span className="inline-flex items-end gap-0.5 h-2.5">
                  <span className="w-0.5 h-2.5 bg-[#C4A574] animate-pulse" />
                  <span className="w-0.5 h-1.5 bg-[#C4A574] animate-bounce" />
                  <span className="w-0.5 h-2 bg-[#C4A574] animate-pulse" />
                </span>
              )}
            </div>
            <select
              aria-label="Pilih Gending Jawa Tengah"
              value={currentTrackIdx}
              onChange={(e) => {
                stepRef.current = 0;
                setCurrentTrackIdx(Number(e.target.value));
              }}
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="bg-transparent text-base italic text-[#F5F0E6] focus:outline-none cursor-pointer pr-1 max-w-[180px] sm:max-w-[210px] truncate"
            >
              {JAVANESE_TRACKS.map((tr, i) => (
                <option key={tr.id} value={i} className="bg-[#161514] text-[#F5F0E6] not-italic text-xs">
                  {tr.title} ({tr.laras})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setIsMuted((prev) => !prev)}
            aria-label={isMuted ? "Nyalakan suara" : "Bisukan suara"}
            className="p-2 border border-[#F5F0E6]/15 hover:border-[#C4A574] text-[#F5F0E6]/75 hover:text-[#C4A574] transition-colors shrink-0"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      )}

      {/* Modal Detail Destinasi & Peta Google Maps */}
      {activeSpot && (
        <div
          onClick={() => setActiveSpot(null)}
          className="fixed inset-0 z-50 bg-[#161514]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F5F0E6] text-[#161514] border border-[#161514]/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="relative aspect-[16/9] w-full bg-[#161514]">
              <img
                src={activeSpot.image}
                alt={activeSpot.name}
                className="w-full h-full object-cover opacity-90"
              />
              <button
                type="button"
                onClick={() => setActiveSpot(null)}
                aria-label="Tutup detail"
                className="absolute top-4 right-4 w-9 h-9 bg-[#161514]/85 text-[#F5F0E6] hover:bg-[#C4A574] hover:text-[#161514] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#161514] via-[#161514]/70 to-transparent p-6 sm:p-8 text-[#F5F0E6]">
                <span className="text-[10px] tracking-[0.26em] uppercase text-[#C4A574]">
                  {activeSpot.region} • {activeSpot.category}
                </span>
                <h3
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-3xl sm:text-4xl font-normal mt-1"
                >
                  {activeSpot.name}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-sm sm:text-[15px] text-[#161514]/80 font-light leading-relaxed">
                {activeSpot.summary}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-[#161514]/15 text-xs">
                <div>
                  <span className="block text-[9px] tracking-[0.22em] uppercase text-[#8C7047] mb-1">
                    Waktu Terbaik
                  </span>
                  <span className="font-medium text-[#161514]">
                    {activeSpot.bestTime}
                  </span>
                </div>
                <div>
                  <span className="block text-[9px] tracking-[0.22em] uppercase text-[#8C7047] mb-1">
                    Estimasi Biaya
                  </span>
                  <span className="font-medium text-[#161514]">
                    {activeSpot.costLabel}
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block text-[9px] tracking-[0.22em] uppercase text-[#8C7047] mb-1">
                    Sajian / Highlight
                  </span>
                  <span className="font-medium text-[#161514]">
                    {activeSpot.mustTry}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-[10px] tracking-[0.24em] uppercase text-[#8C7047] mb-2">
                  Panduan Rute &amp; Akses
                </h4>
                <p className="text-xs sm:text-sm text-[#161514]/75 font-light leading-relaxed">
                  {activeSpot.route}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <h4 className="text-[10px] tracking-[0.24em] uppercase text-[#8C7047] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Lokasi Google Maps</span>
                  </h4>
                  <a
                    href={getGoogleMapsUrl(activeSpot)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-[#161514] hover:text-[#8C7047] border-b border-[#161514]/30 hover:border-[#8C7047] pb-0.5 transition-colors"
                  >
                    <span>Buka di Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="w-full h-56 sm:h-64 border border-[#161514]/20 bg-[#EAE3D5] overflow-hidden">
                  <iframe
                    title={`Peta lokasi ${activeSpot.name}`}
                    src={getGoogleMapsEmbedUrl(activeSpot)}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div>
                <h4 className="text-[10px] tracking-[0.24em] uppercase text-[#8C7047] mb-2">
                  Catatan &amp; Tips Berkunjung
                </h4>
                <ul className="space-y-2">
                  {activeSpot.tips.map((tip, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#161514]/75 font-light"
                    >
                      <span className="text-[#8C7047] mt-0.5">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#161514]/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleSaveSpot(activeSpot.id)}
                    className={`px-5 py-3 text-[10px] tracking-[0.22em] uppercase transition-colors flex items-center gap-2 ${
                      savedIds.includes(activeSpot.id)
                        ? "bg-[#8C7047] text-[#F5F0E6]"
                        : "bg-[#161514] text-[#F5F0E6] hover:bg-[#8C7047]"
                    }`}
                  >
                    {savedIds.includes(activeSpot.id) ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5" />
                        <span>Tersimpan di Rencana</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" />
                        <span>Simpan ke Rencana</span>
                      </>
                    )}
                  </button>

                  <a
                    href={getGoogleMapsUrl(activeSpot)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 border border-[#161514] text-[10px] tracking-[0.22em] uppercase text-[#161514] hover:bg-[#161514] hover:text-[#F5F0E6] transition-colors inline-flex items-center gap-2"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Petunjuk Arah</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveSpot(null)}
                  className="px-5 py-3 border border-[#161514]/25 text-[10px] tracking-[0.22em] uppercase text-[#161514] hover:border-[#161514] transition-colors"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}