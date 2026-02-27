import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import {
  PlaneTakeoff,
  PlaneLanding,
  ArrowLeftRight,
  CalendarDays,
  Check,
  ChevronDown,
  Search,
  Clock,
  LogOut,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { SiWhatsapp, SiInstagram, SiX } from "react-icons/si";
import { useAuth } from "@/context/AuthContext";
import { AuthModal } from "@/components/AuthModal";
import type { Flight } from "@shared/schema";

const imgLogoBranco =
  "https://www.figma.com/api/mcp/asset/f263c944-f203-4bec-a489-927907f35d8e";
const imgLogoBrancoFooter =
  "https://www.figma.com/api/mcp/asset/d122fc74-02f0-4dfa-8bf4-e8ababb64b37";
const imgBannerPesquisa =
  "https://www.figma.com/api/mcp/asset/4592beb6-b1e1-4f53-9f0d-72d4d29abe8e";

const AIRLINES = ["LATAM", "GOL", "Azul"];
const STOPS_OPTIONS = [
  { label: "Direto", value: 0 },
  { label: "1 parada", value: 1 },
  { label: "2+ paradas", value: 2 },
];
const PERIOD_OPTIONS = [
  { label: "Madrugada", subtitle: "00h às 05h59", value: "madrugada" },
  { label: "Manhã", subtitle: "06h às 11h59", value: "manha" },
  { label: "Tarde", subtitle: "12h às 17h59", value: "tarde" },
  { label: "Noite", subtitle: "18h às 23h59", value: "noite" },
];

function formatPrice(val: string | number) {
  const n = typeof val === "string" ? parseFloat(val) : val;
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h${m > 0 ? ` ${m}min` : ""}`;
}

function getHourCategory(time: string) {
  const hour = parseInt(time.split(":")[0], 10);
  if (hour < 6) return "madrugada";
  if (hour < 12) return "manha";
  if (hour < 18) return "tarde";
  return "noite";
}

function AirlineBadge({ airline }: { airline: string }) {
  const colors: Record<string, string> = {
    LATAM: "bg-red-600",
    GOL: "bg-orange-500",
    Azul: "bg-blue-600",
  };
  return (
    <span
      className={`inline-flex items-center justify-center text-white text-xs font-bold px-2 py-1 rounded ${colors[airline] || "bg-gray-500"}`}
    >
      {airline}
    </span>
  );
}

export default function Busca() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [authModal, setAuthModal] = useState<"login" | "register" | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const initial =
    user?.name?.charAt(0).toUpperCase() ||
    user?.username?.charAt(0).toUpperCase() ||
    "U";

  const [tripType, setTripType] = useState<"round" | "one-way">("round");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [dateIda, setDateIda] = useState("");
  const [dateVolta, setDateVolta] = useState("");

  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [selectedStops, setSelectedStops] = useState<number[]>([]);
  const [selectedPeriods, setSelectedPeriods] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(1000);

  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);

  const { data: flights = [], isLoading } = useQuery<Flight[]>({
    queryKey: ["/api/flights"],
  });

  const filteredFlights = useMemo(() => {
    return flights.filter((f) => {
      if (selectedAirlines.length > 0 && !selectedAirlines.includes(f.airline)) return false;
      if (selectedStops.length > 0) {
        const stopsVal = f.stops >= 2 ? 2 : f.stops;
        if (!selectedStops.includes(stopsVal)) return false;
      }
      if (selectedPeriods.length > 0) {
        const cat = getHourCategory(f.departure_time);
        if (!selectedPeriods.includes(cat)) return false;
      }
      if (parseFloat(String(f.price)) > maxPrice) return false;
      return true;
    });
  }, [flights, selectedAirlines, selectedStops, selectedPeriods, maxPrice]);

  function toggleAirline(a: string) {
    setSelectedAirlines((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]
    );
  }
  function toggleStops(v: number) {
    setSelectedStops((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]
    );
  }
  function togglePeriod(v: string) {
    setSelectedPeriods((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]
    );
  }

  function swapCities() {
    setOrigin(destination);
    setDestination(origin);
  }

  async function handleLogout() {
    await logout();
    setLocation("/");
  }

  const basePrice = selectedFlight ? parseFloat(String(selectedFlight.price)) : 0;
  const baggageFee = selectedFlight ? parseFloat(String(selectedFlight.baggage_fee)) : 0;
  const boardingTax = selectedFlight ? parseFloat(String(selectedFlight.boarding_tax)) : 0;
  const totalPrice = basePrice + baggageFee + boardingTax;

  const FiltersPanel = () => (
    <div className="flex flex-col gap-6" data-testid="filters-panel">
      <div>
        <h3 className="text-[#1d1b20] font-medium text-base mb-3">Companhia aérea</h3>
        <div className="flex flex-col gap-3">
          {AIRLINES.map((airline) => (
            <label
              key={airline}
              className="flex items-center gap-3 cursor-pointer"
              data-testid={`filter-airline-${airline.toLowerCase()}`}
            >
              <div
                onClick={() => toggleAirline(airline)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors cursor-pointer ${
                  selectedAirlines.includes(airline)
                    ? "bg-[#6750a4] border-[#6750a4]"
                    : "border-[#79747e] bg-white"
                }`}
              >
                {selectedAirlines.includes(airline) && (
                  <Check className="w-3 h-3 text-white" />
                )}
              </div>
              <span className="text-[#49454f] text-sm">{airline}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-[#e0e0e0]" />

      <div>
        <h3 className="text-[#1d1b20] font-medium text-base mb-3">Número de paradas</h3>
        <div className="flex flex-col gap-3">
          {STOPS_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-3 cursor-pointer"
              data-testid={`filter-stops-${opt.value}`}
            >
              <div
                onClick={() => toggleStops(opt.value)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors cursor-pointer ${
                  selectedStops.includes(opt.value)
                    ? "bg-[#6750a4] border-[#6750a4]"
                    : "border-[#79747e] bg-white"
                }`}
              >
                {selectedStops.includes(opt.value) && (
                  <Check className="w-3 h-3 text-white" />
                )}
              </div>
              <span className="text-[#49454f] text-sm">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-[#e0e0e0]" />

      <div>
        <h3 className="text-[#1d1b20] font-medium text-base mb-3">Período</h3>
        <div className="flex flex-col gap-3">
          {PERIOD_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-3 cursor-pointer"
              data-testid={`filter-period-${opt.value}`}
            >
              <div
                onClick={() => togglePeriod(opt.value)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors cursor-pointer ${
                  selectedPeriods.includes(opt.value)
                    ? "bg-[#6750a4] border-[#6750a4]"
                    : "border-[#79747e] bg-white"
                }`}
              >
                {selectedPeriods.includes(opt.value) && (
                  <Check className="w-3 h-3 text-white" />
                )}
              </div>
              <div>
                <p className="text-[#49454f] text-sm">{opt.label}</p>
                <p className="text-[#79747e] text-xs">{opt.subtitle}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-[#e0e0e0]" />

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[#1d1b20] font-medium text-base">Preço máximo</h3>
          <span className="text-[#6750a4] text-sm font-semibold">{formatPrice(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={100}
          max={1000}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#6750a4]"
          data-testid="filter-price-slider"
        />
        <div className="flex justify-between text-xs text-[#79747e] mt-1">
          <span>R$ 100</span>
          <span>R$ 1.000</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Roboto', sans-serif" }}>
      <header className="bg-black w-full" data-testid="busca-header">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-4 sm:px-10 lg:px-[220px] py-4">
          <button
            onClick={() => setLocation("/")}
            className="h-10 w-[162px] relative shrink-0"
            data-testid="logo-link"
          >
            <img
              src={imgLogoBranco}
              alt="Jornada Milhas"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </button>
          <nav className="flex items-center gap-10">
            <button className="text-white text-base font-medium leading-6 hover:opacity-80 transition-opacity">
              Vender milhas
            </button>
            <button className="text-white text-base font-medium leading-6 hover:opacity-80 transition-opacity">
              Sobre
            </button>
            <div className="flex items-center gap-4">
              {user ? (
                <>
                  <button
                    onClick={() => setLocation("/perfil")}
                    data-testid="nav-avatar"
                    className="w-10 h-10 rounded-full bg-[#eaddff] flex items-center justify-center hover:opacity-90 transition-opacity"
                    title={user.name || user.username}
                  >
                    <span className="text-[#6750a4] font-semibold text-base leading-none">
                      {initial}
                    </span>
                  </button>
                  <button
                    onClick={handleLogout}
                    data-testid="btn-sair"
                    className="flex items-center gap-2 border border-[#79747e] text-[#6750a4] text-sm font-medium leading-5 px-4 py-[10px] rounded-[100px] hover:bg-[#6750a4]/5 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setAuthModal("register")}
                    data-testid="nav-cadastre-se"
                    className="bg-[#6750a4] text-white text-sm font-medium leading-5 px-6 py-[10px] rounded-[100px] hover:opacity-90 transition-opacity"
                  >
                    Cadastre-se
                  </button>
                  <button
                    onClick={() => setAuthModal("login")}
                    data-testid="nav-entrar"
                    className="border border-[#79747e] text-[#6750a4] text-sm font-medium leading-5 px-6 py-[10px] rounded-[100px] hover:bg-[#6750a4]/5 transition-colors"
                  >
                    Entrar
                  </button>
                </>
              )}
            </div>
          </nav>
        </div>
      </header>

      {authModal && (
        <AuthModal
          open={true}
          onClose={() => setAuthModal(null)}
          initialView={authModal}
        />
      )}

      <section className="relative w-full overflow-hidden" style={{ height: "180px" }} data-testid="busca-banner">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src={imgBannerPesquisa}
            alt="Banner Pesquisa"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[196px] h-full flex items-center">
          <h1 className="text-white text-[32px] font-normal leading-10">
            Busca de passagens
          </h1>
        </div>
      </section>

      <section className="w-full bg-[#f5f5f5]" data-testid="search-form-section">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[196px] py-6">
          <div className="bg-white rounded-[16px] p-6 flex flex-col gap-4 shadow-sm">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-stretch h-10" data-testid="trip-type-selector">
                <button
                  data-testid="btn-ida-volta"
                  onClick={() => setTripType("round")}
                  className={`flex items-center gap-2 px-3 py-2 rounded-l-[100px] border border-[#79747e] text-sm font-medium leading-5 transition-colors ${
                    tripType === "round" ? "bg-[#e8def8] text-[#1d192b]" : "bg-transparent text-[#1d1b20]"
                  }`}
                >
                  {tripType === "round" && <Check className="w-4 h-4" />}
                  Ida e volta
                </button>
                <button
                  data-testid="btn-somente-ida"
                  onClick={() => setTripType("one-way")}
                  className={`flex items-center gap-2 px-3 py-2 rounded-r-[100px] border border-l-0 border-[#79747e] text-sm font-medium leading-5 transition-colors ${
                    tripType === "one-way" ? "bg-[#e8def8] text-[#1d192b]" : "bg-transparent text-[#1d1b20]"
                  }`}
                >
                  {tripType === "one-way" && <Check className="w-4 h-4" />}
                  Somente Ida
                </button>
              </div>
              <button
                data-testid="filter-chip"
                className="flex items-center gap-2 h-8 pl-4 pr-2 py-[6px] border border-[#79747e] rounded-lg text-sm font-medium text-[#49454f] leading-5 hover:bg-black/5 transition-colors"
              >
                1 adulto
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-stretch gap-0 flex-wrap gap-y-3">
              <div className="flex items-stretch flex-1 min-w-[260px]">
                <div className="flex items-center flex-1 bg-white border border-[#79747e] rounded-l-[4px] px-3 gap-3 h-14">
                  <PlaneTakeoff className="w-5 h-5 text-[#49454f] shrink-0" />
                  <input
                    data-testid="input-origem"
                    type="text"
                    placeholder="Origem"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="flex-1 bg-transparent text-sm text-[#1d1b20] placeholder:text-[#49454f] outline-none"
                  />
                </div>
                <button
                  data-testid="btn-swap"
                  onClick={swapCities}
                  className="flex items-center justify-center w-10 h-14 bg-white border-t border-b border-[#79747e] text-[#49454f] hover:bg-gray-50 transition-colors shrink-0"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>
                <div className="flex items-center flex-1 bg-white border border-l-0 border-[#79747e] px-3 gap-3 h-14">
                  <PlaneLanding className="w-5 h-5 text-[#49454f] shrink-0" />
                  <input
                    data-testid="input-destino"
                    type="text"
                    placeholder="Destino"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="flex-1 bg-transparent text-sm text-[#1d1b20] placeholder:text-[#49454f] outline-none"
                  />
                </div>
              </div>

              <div className="flex items-stretch">
                <div className="flex items-center bg-white border border-l-0 border-[#79747e] px-4 gap-2 h-14 min-w-[150px]">
                  <div className="flex flex-col flex-1">
                    <label className="text-[11px] text-[#49454f] leading-4">Data de ida</label>
                    <input
                      data-testid="input-data-ida"
                      type="date"
                      value={dateIda}
                      onChange={(e) => setDateIda(e.target.value)}
                      className="bg-transparent text-sm text-[#1d1b20] outline-none w-full"
                    />
                  </div>
                  <CalendarDays className="w-5 h-5 text-[#49454f] shrink-0" />
                </div>
                {tripType === "round" && (
                  <div className="flex items-center bg-white border border-l-0 border-[#79747e] px-4 gap-2 h-14 min-w-[150px]">
                    <div className="flex flex-col flex-1">
                      <label className="text-[11px] text-[#49454f] leading-4">Data de volta</label>
                      <input
                        data-testid="input-data-volta"
                        type="date"
                        value={dateVolta}
                        onChange={(e) => setDateVolta(e.target.value)}
                        className="bg-transparent text-sm text-[#1d1b20] outline-none w-full"
                      />
                    </div>
                    <CalendarDays className="w-5 h-5 text-[#49454f] shrink-0" />
                  </div>
                )}
                <button
                  data-testid="btn-buscar"
                  className="flex items-center justify-center gap-2 bg-[#6750a4] text-white text-sm font-medium leading-5 px-6 h-14 rounded-r-[4px] hover:opacity-90 transition-opacity shrink-0"
                >
                  <Search className="w-4 h-4" />
                  Buscar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f5f5f5] pb-12" data-testid="results-section">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[196px]">
          <div className="flex items-center justify-between mb-4 lg:hidden">
            <span className="text-[#49454f] text-sm">
              {filteredFlights.length} voo{filteredFlights.length !== 1 ? "s" : ""} encontrado{filteredFlights.length !== 1 ? "s" : ""}
            </span>
            <button
              onClick={() => setShowMobileFilters(true)}
              className="flex items-center gap-2 bg-[#6750a4] text-white text-sm font-medium px-4 py-2 rounded-[100px]"
              data-testid="btn-mobile-filters"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtros
            </button>
          </div>

          {showMobileFilters && (
            <div className="fixed inset-0 z-50 bg-black/50 lg:hidden" onClick={() => setShowMobileFilters(false)}>
              <div
                className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-[#1d1b20] font-medium text-lg">Filtros</h2>
                  <button onClick={() => setShowMobileFilters(false)}>
                    <X className="w-5 h-5 text-[#49454f]" />
                  </button>
                </div>
                <FiltersPanel />
              </div>
            </div>
          )}

          <div className="flex gap-6 items-start">
            <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white rounded-[16px] p-6 shadow-sm sticky top-6" data-testid="sidebar-filters">
              <h2 className="text-[#1d1b20] font-semibold text-lg mb-6">Filtros</h2>
              <FiltersPanel />
            </aside>

            <div className="flex-1 flex flex-col gap-4 min-w-0">
              <div className="hidden lg:flex items-center justify-between">
                <span className="text-[#49454f] text-sm">
                  {filteredFlights.length} voo{filteredFlights.length !== 1 ? "s" : ""} encontrado{filteredFlights.length !== 1 ? "s" : ""}
                </span>
              </div>

              {isLoading ? (
                <div className="flex flex-col gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white rounded-[16px] p-5 shadow-sm animate-pulse">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-6 bg-gray-200 rounded" />
                        <div className="flex-1 h-4 bg-gray-200 rounded" />
                        <div className="w-20 h-6 bg-gray-200 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredFlights.length === 0 ? (
                <div className="bg-white rounded-[16px] p-10 shadow-sm text-center">
                  <PlaneTakeoff className="w-12 h-12 text-[#6750a4] opacity-40 mx-auto mb-3" />
                  <p className="text-[#49454f] text-base">Nenhum voo encontrado com os filtros selecionados.</p>
                  <p className="text-[#79747e] text-sm mt-1">Tente ajustar os filtros para ver mais opções.</p>
                </div>
              ) : (
                filteredFlights.map((flight) => {
                  const isSelected = selectedFlight?.id === flight.id;
                  return (
                    <button
                      key={flight.id}
                      data-testid={`flight-card-${flight.id}`}
                      onClick={() => setSelectedFlight(isSelected ? null : flight)}
                      className={`w-full text-left bg-white rounded-[16px] p-5 shadow-sm border-2 transition-all hover:shadow-md ${
                        isSelected ? "border-[#6750a4]" : "border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3 flex-wrap">
                        <AirlineBadge airline={flight.airline} />
                        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                          <div className="text-center">
                            <p className="text-[#1d1b20] font-semibold text-lg leading-tight">{flight.departure_time}</p>
                            <p className="text-[#79747e] text-xs">{flight.origin_code}</p>
                          </div>
                          <div className="flex-1 flex flex-col items-center gap-1 px-3">
                            <div className="flex items-center gap-1 text-[#79747e] text-xs">
                              <Clock className="w-3 h-3" />
                              {formatDuration(flight.duration_minutes)}
                            </div>
                            <div className="relative w-full flex items-center">
                              <div className="flex-1 border-t border-dashed border-[#c4c4c4]" />
                              <PlaneTakeoff className="w-3 h-3 text-[#6750a4] mx-1" />
                              <div className="flex-1 border-t border-dashed border-[#c4c4c4]" />
                            </div>
                            <p className="text-[#79747e] text-xs">
                              {flight.stops === 0 ? "Direto" : flight.stops === 1 ? "1 parada" : `${flight.stops} paradas`}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-[#1d1b20] font-semibold text-lg leading-tight">{flight.arrival_time}</p>
                            <p className="text-[#79747e] text-xs">{flight.destination_code}</p>
                          </div>
                        </div>
                        <div className="text-right ml-auto">
                          <p className="text-[11px] text-[#49454f]">a partir de</p>
                          <p className="text-[#f97316] font-bold text-xl leading-tight">{formatPrice(flight.price)}</p>
                          <p className="text-[#79747e] text-xs">por pessoa</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[#f0f0f0]">
                        <span className="text-[#79747e] text-xs">
                          {flight.origin} → {flight.destination}
                        </span>
                        {flight.baggage_fee && parseFloat(String(flight.baggage_fee)) > 0 ? (
                          <span className="text-[#6750a4] text-xs font-medium">Bagagem inclusa</span>
                        ) : (
                          <span className="text-[#79747e] text-xs">Sem bagagem</span>
                        )}
                        {isSelected && (
                          <span className="ml-auto text-[#6750a4] text-xs font-semibold flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            Selecionado
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <aside className="hidden lg:flex flex-col w-72 shrink-0" data-testid="price-summary">
              <div className="bg-white rounded-[16px] p-6 shadow-sm sticky top-6">
                <h2 className="text-[#1d1b20] font-semibold text-lg mb-4">Resumo de valores</h2>
                {selectedFlight ? (
                  <>
                    <div className="bg-[#f5f0ff] rounded-[12px] p-4 mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <AirlineBadge airline={selectedFlight.airline} />
                        <span className="text-[#1d1b20] text-sm font-medium">
                          {selectedFlight.origin_code} → {selectedFlight.destination_code}
                        </span>
                      </div>
                      <p className="text-[#49454f] text-xs">
                        {selectedFlight.departure_time} • {formatDuration(selectedFlight.duration_minutes)} •{" "}
                        {selectedFlight.stops === 0 ? "Direto" : `${selectedFlight.stops} parada${selectedFlight.stops > 1 ? "s" : ""}`}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[#49454f] text-sm">Passagem</span>
                        <span className="text-[#1d1b20] text-sm font-medium">{formatPrice(basePrice)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#49454f] text-sm">Taxa de bagagem</span>
                        <span className="text-[#1d1b20] text-sm font-medium">
                          {baggageFee > 0 ? formatPrice(baggageFee) : "Incluída"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#49454f] text-sm">Taxa de embarque</span>
                        <span className="text-[#1d1b20] text-sm font-medium">{formatPrice(boardingTax)}</span>
                      </div>
                    </div>

                    <div className="border-t border-[#e0e0e0] pt-3 mb-5">
                      <div className="flex items-center justify-between">
                        <span className="text-[#1d1b20] font-semibold text-base">Total</span>
                        <span className="text-[#f97316] font-bold text-xl">{formatPrice(totalPrice)}</span>
                      </div>
                      <p className="text-[#79747e] text-xs mt-1">por pessoa, ida</p>
                    </div>

                    <button
                      data-testid="btn-comprar"
                      className="w-full bg-[#6750a4] text-white text-sm font-medium leading-5 py-3 rounded-[100px] hover:opacity-90 transition-opacity"
                    >
                      Comprar passagem
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center text-center py-6 gap-3">
                    <PlaneTakeoff className="w-10 h-10 text-[#6750a4] opacity-30" />
                    <p className="text-[#49454f] text-sm">
                      Selecione um voo para ver o resumo de valores.
                    </p>
                  </div>
                )}
              </div>
            </aside>
          </div>

          {selectedFlight && (
            <div className="lg:hidden mt-4 bg-white rounded-[16px] p-5 shadow-sm" data-testid="price-summary-mobile">
              <h2 className="text-[#1d1b20] font-semibold text-base mb-4">Resumo de valores</h2>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <AirlineBadge airline={selectedFlight.airline} />
                  <span className="text-sm text-[#1d1b20]">{selectedFlight.origin_code} → {selectedFlight.destination_code}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 mb-3">
                <div className="flex justify-between text-sm"><span className="text-[#49454f]">Passagem</span><span>{formatPrice(basePrice)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-[#49454f]">Taxa de bagagem</span><span>{baggageFee > 0 ? formatPrice(baggageFee) : "Incluída"}</span></div>
                <div className="flex justify-between text-sm"><span className="text-[#49454f]">Taxa de embarque</span><span>{formatPrice(boardingTax)}</span></div>
              </div>
              <div className="border-t border-[#e0e0e0] pt-3 flex items-center justify-between mb-4">
                <span className="font-semibold text-[#1d1b20]">Total</span>
                <span className="text-[#f97316] font-bold text-xl">{formatPrice(totalPrice)}</span>
              </div>
              <button
                data-testid="btn-comprar-mobile"
                className="w-full bg-[#6750a4] text-white text-sm font-medium py-3 rounded-[100px] hover:opacity-90 transition-opacity"
              >
                Comprar passagem
              </button>
            </div>
          )}
        </div>
      </section>

      <footer className="bg-black w-full" data-testid="busca-footer">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[220px] py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="h-10 w-[162px] relative shrink-0">
            <img
              src={imgLogoBrancoFooter}
              alt="Jornada Milhas"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col items-center gap-3">
            <p className="text-[#f5f5f5] text-sm">Acesse nossas redes:</p>
            <div className="flex items-center gap-3">
              <SiWhatsapp className="w-6 h-6 text-white hover:text-[#6750a4] cursor-pointer transition-colors" />
              <SiInstagram className="w-6 h-6 text-white hover:text-[#6750a4] cursor-pointer transition-colors" />
              <SiX className="w-6 h-6 text-white hover:text-[#6750a4] cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
