import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ArrowLeftRight,
  Check,
  ChevronDown,
  CalendarDays,
  PlaneTakeoff,
  PlaneLanding,
  Search,
  MapPin,
  Users,
} from "lucide-react";
import { SiWhatsapp, SiInstagram, SiX } from "react-icons/si";
import type { Promotion } from "@shared/schema";

const imgLogoBranco =
  "https://www.figma.com/api/mcp/asset/f263c944-f203-4bec-a489-927907f35d8e";
const imgLogoBrancoFooter =
  "https://www.figma.com/api/mcp/asset/d122fc74-02f0-4dfa-8bf4-e8ababb64b37";
const imgBanner1 =
  "https://www.figma.com/api/mcp/asset/06490d5f-f3e5-437c-ac5b-5b1b00e00089";
const imgBanner1Ellipse1 =
  "https://www.figma.com/api/mcp/asset/8128034e-75d9-4ba7-9ab3-c4d6e42892ba";
const imgBanner1Ellipse3 =
  "https://www.figma.com/api/mcp/asset/b24c6244-57e6-41d1-9715-1e3fec8d9e9f";
const imgBanner1A =
  "https://www.figma.com/api/mcp/asset/e11cc071-4bda-4d3d-8d41-682476719652";
const imgBanner2 =
  "https://www.figma.com/api/mcp/asset/f01a146e-c564-4e95-adfa-e487728bb0af";
const imgAvatar1 =
  "https://www.figma.com/api/mcp/asset/c32de92e-ff00-4ba2-83ee-d367e733c4e0";
const imgAvatar2 =
  "https://www.figma.com/api/mcp/asset/177ee651-0bc6-4015-bc57-0e3b635ae8e9";
const imgAvatar3 =
  "https://www.figma.com/api/mcp/asset/8adf8e55-dd1a-439c-bd8c-b92c00d36eea";

const testimonials = [
  {
    id: 1,
    text: "A Jornada foi uma das melhores agências de viagens que eu já experimentei. O serviço ao cliente foi excepcional, e toda a equipe foi muito atenciosa e prestativa.",
    name: "Lauro Matos",
    avatar: imgAvatar1,
  },
  {
    id: 2,
    text: "Recomendo fortemente a agência de viagens Jornada. Eles oferecem um serviço personalizado e de alta qualidade que excedeu minhas expectativas em minha última viagem.",
    name: "Talita Magalhães",
    avatar: imgAvatar2,
  },
  {
    id: 3,
    text: "Minha viagem com a Jornada foi incrível! Recomendo muito a agência para quem busca uma experiência emocionante e personalizada a partir das nossas necessidades.",
    name: "Mariana Faustino",
    avatar: imgAvatar3,
  },
];

function formatPrice(price: string) {
  return `R$ ${Number(price).toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

function formatDate(dateStr: string) {
  const [year, month, day] = dateStr.split("-");
  return new Date(Number(year), Number(month) - 1, Number(day)).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function Home() {
  const [tripType, setTripType] = useState<"round" | "one-way">("round");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [dateIda, setDateIda] = useState("");
  const [dateVolta, setDateVolta] = useState("");

  const { data: promotions = [], isLoading: isLoadingPromos } = useQuery<Promotion[]>({
    queryKey: ["/api/promotions"],
  });
  const [showAllPromos, setShowAllPromos] = useState(false);
  const visiblePromos = showAllPromos ? promotions : promotions.slice(0, 4);

  function swapCities() {
    setOrigin(destination);
    setDestination(origin);
  }

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* ── Header ── */}
      <header className="bg-black w-full" data-testid="header">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-4 sm:px-10 lg:px-[220px] py-4">
          <div className="h-10 w-[162px] relative shrink-0" data-testid="logo">
            <img
              src={imgLogoBranco}
              alt="Jornada Milhas"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>
          <nav className="flex items-center gap-10" data-testid="nav">
            <button
              data-testid="nav-vender-milhas"
              className="text-white text-base font-medium leading-6 hover:opacity-80 transition-opacity"
            >
              Vender milhas
            </button>
            <button
              data-testid="nav-sobre"
              className="text-white text-base font-medium leading-6 hover:opacity-80 transition-opacity"
            >
              Sobre
            </button>
            <div className="flex items-center gap-4">
              <button
                data-testid="nav-cadastre-se"
                className="bg-[#6750a4] text-white text-sm font-medium leading-5 px-6 py-[10px] rounded-[100px] hover:opacity-90 transition-opacity"
              >
                Cadastre-se
              </button>
              <button
                data-testid="nav-entrar"
                className="border border-[#79747e] text-[#6750a4] text-sm font-medium leading-5 px-6 py-[10px] rounded-[100px] hover:bg-[#6750a4]/5 transition-colors"
              >
                Entrar
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* ── Banner / Hero ── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: "400px" }}
        data-testid="hero-section"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src={imgBanner1}
            alt="Banner Jornada Milhas"
            className="absolute w-full max-w-none object-cover"
            style={{ height: "145.14%", top: "-45.82%" }}
          />
        </div>

        <div className="relative h-full max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[220px] flex items-center justify-between gap-6">
          <div className="flex flex-col gap-6 shrink-0">
            <h1
              className="text-white font-normal leading-[52px]"
              style={{ fontSize: "45px", fontVariationSettings: "'wdth' 100" }}
              data-testid="hero-title"
            >
              Compartilhe milhas,
              <br />
              compartilhe o mundo.
            </h1>
            <div className="flex items-center gap-3 flex-wrap">
              <button
                data-testid="hero-cta-primary"
                className="bg-[#6750a4] text-white text-base font-semibold px-8 py-3 rounded-[100px] flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                Ver Promoções
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                data-testid="hero-cta-secondary"
                className="border border-white/40 text-white backdrop-blur-sm bg-white/10 text-base font-semibold px-8 py-3 rounded-[100px] hover:bg-white/20 transition-colors"
              >
                Vender Milhas
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center leading-0 relative shrink-0 hidden lg:flex">
            <div className="rotate-180 -scale-y-100">
              <div className="inline-grid grid-cols-[max-content] grid-rows-[max-content] place-items-start relative">
                <div className="col-start-1 row-start-1 ml-[272px] mt-[75px] relative size-[215px]">
                  <img
                    src={imgBanner1Ellipse3}
                    alt=""
                    className="absolute block max-w-none size-full"
                  />
                </div>
                <div className="col-start-1 row-start-1 flex items-center justify-center ml-[272px] mt-0 relative size-[123px]">
                  <div className="rotate-180 -scale-y-100">
                    <img
                      src={imgBanner1A}
                      alt=""
                      className="relative block max-w-none w-[123px] h-[123px]"
                    />
                  </div>
                </div>
                <div className="col-start-1 row-start-1 h-[311px] ml-0 mt-[0.41px] relative w-[310px]">
                  <img
                    src={imgBanner1Ellipse1}
                    alt=""
                    className="absolute block max-w-none size-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Passagens / Search ── */}
      <section className="w-full" data-testid="search-section">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[196px] py-10">
          <div className="bg-[#f5f5f5] rounded-[16px] p-6 flex flex-col gap-8">
            <h2
              className="text-black text-[32px] font-normal leading-10"
              style={{ fontVariationSettings: "'wdth' 100" }}
              data-testid="search-title"
            >
              Passagens
            </h2>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 flex-wrap">
                <div
                  className="flex items-stretch h-12"
                  data-testid="trip-type-selector"
                >
                  <button
                    data-testid="btn-ida-volta"
                    onClick={() => setTripType("round")}
                    className={`flex items-center gap-2 px-3 py-[10px] rounded-l-[100px] border border-[#79747e] text-sm font-medium leading-5 transition-colors ${
                      tripType === "round"
                        ? "bg-[#e8def8] text-[#1d192b]"
                        : "bg-transparent text-[#1d1b20]"
                    }`}
                  >
                    {tripType === "round" && <Check className="w-5 h-5" />}
                    Ida e volta
                  </button>
                  <button
                    data-testid="btn-somente-ida"
                    onClick={() => setTripType("one-way")}
                    className={`flex items-center gap-2 px-3 py-[10px] rounded-r-[100px] border border-l-0 border-[#79747e] text-sm font-medium leading-5 transition-colors ${
                      tripType === "one-way"
                        ? "bg-[#e8def8] text-[#1d192b]"
                        : "bg-transparent text-[#1d1b20]"
                    }`}
                  >
                    {tripType === "one-way" && <Check className="w-5 h-5" />}
                    Somente Ida
                  </button>
                </div>

                <button
                  data-testid="filter-chip"
                  className="flex items-center gap-2 h-8 pl-4 pr-2 py-[6px] border border-[#79747e] rounded-lg text-sm font-medium text-[#49454f] leading-5 hover:bg-black/5 transition-colors"
                >
                  1 adulto
                  <ChevronDown className="w-6 h-6" />
                </button>
              </div>

              <div className="flex items-stretch gap-0 flex-wrap gap-y-3">
                <div className="flex items-stretch flex-1 min-w-[280px]">
                  <div className="flex items-center flex-1 bg-white border border-[#79747e] rounded-l-[4px] px-3 gap-3 h-14">
                    <PlaneTakeoff className="w-6 h-6 text-[#49454f] shrink-0" />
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
                    title="Trocar cidades"
                  >
                    <ArrowLeftRight className="w-5 h-5" />
                  </button>

                  <div className="flex items-center flex-1 bg-white border border-l-0 border-[#79747e] px-3 gap-3 h-14">
                    <PlaneLanding className="w-6 h-6 text-[#49454f] shrink-0" />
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
                  <div className="flex items-center bg-white border border-l-0 border-[#79747e] px-4 gap-2 h-14 min-w-[156px]">
                    <div className="flex flex-col flex-1">
                      <label className="text-[11px] text-[#49454f] leading-4">
                        Data de ida
                      </label>
                      <input
                        data-testid="input-data-ida"
                        type="date"
                        value={dateIda}
                        onChange={(e) => setDateIda(e.target.value)}
                        className="bg-transparent text-sm text-[#1d1b20] outline-none w-full"
                      />
                    </div>
                    <CalendarDays className="w-6 h-6 text-[#49454f] shrink-0" />
                  </div>

                  {tripType === "round" && (
                    <div className="flex items-center bg-white border border-l-0 border-[#79747e] px-4 gap-2 h-14 min-w-[156px]">
                      <div className="flex flex-col flex-1">
                        <label className="text-[11px] text-[#49454f] leading-4">
                          Data de volta
                        </label>
                        <input
                          data-testid="input-data-volta"
                          type="date"
                          value={dateVolta}
                          onChange={(e) => setDateVolta(e.target.value)}
                          className="bg-transparent text-sm text-[#1d1b20] outline-none w-full"
                        />
                      </div>
                      <CalendarDays className="w-6 h-6 text-[#49454f] shrink-0" />
                    </div>
                  )}

                  <button
                    data-testid="btn-buscar"
                    className="flex items-center justify-center gap-2 bg-[#6750a4] text-white text-sm font-medium leading-5 px-6 h-14 rounded-r-[4px] hover:opacity-90 transition-opacity shrink-0"
                  >
                    <Search className="w-5 h-5" />
                    Buscar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Promoções ── */}
      <section className="w-full" data-testid="promotions-section">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[220px] py-10">
          <h2
            className="text-black text-[32px] font-normal leading-10 mb-8"
            style={{ fontVariationSettings: "'wdth' 100" }}
            data-testid="promotions-title"
          >
            Promoções
          </h2>

          {isLoadingPromos ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-[#f0edf4] rounded-[16px] overflow-hidden animate-pulse shadow-sm"
                  style={{ height: "380px" }}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {visiblePromos.map((promo) => (
                <div
                  key={promo.id}
                  data-testid={`card-promo-${promo.id}`}
                  className="bg-[#f0edf4] rounded-[16px] overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative w-full" style={{ height: "260px" }}>
                    <img
                      src={promo.image}
                      alt={promo.name}
                      data-testid={`img-promo-${promo.id}`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#f97316] text-white text-xs font-semibold px-3 py-1 rounded-[100px] uppercase tracking-wide">
                        Promoção
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                      <p
                        className="text-white text-xl font-semibold leading-7 drop-shadow"
                        data-testid={`text-title-${promo.id}`}
                      >
                        {promo.name}
                      </p>
                      <div className="flex items-center gap-1 text-white/90 text-xs shrink-0 ml-2" data-testid={`text-location-${promo.id}`}>
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{promo.country}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 p-5 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] text-[#79747e] uppercase tracking-widest font-medium">
                          a partir de
                        </span>
                        <p
                          className="text-[#f97316] text-[28px] font-bold leading-8"
                          data-testid={`text-price-${promo.id}`}
                        >
                          {formatPrice(promo.price)}
                        </p>
                      </div>
                      <div className="w-[1px] self-stretch bg-[#ece6f0]" />
                      <div className="flex flex-col gap-1.5 text-xs text-[#49454f] min-w-0">
                        <div className="flex items-center gap-1.5" data-testid={`text-date-${promo.id}`}>
                          <CalendarDays className="w-3.5 h-3.5 text-[#6750a4] shrink-0" />
                          <span className="truncate">{formatDate(promo.date)}</span>
                        </div>
                        <div className="flex items-center gap-1.5" data-testid={`text-people-${promo.id}`}>
                          <Users className="w-3.5 h-3.5 text-[#6750a4] shrink-0" />
                          <span>{promo.people} {promo.people === 1 ? "pessoa" : "pessoas"}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#6750a4] shrink-0" />
                          <span className="truncate">{promo.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="h-[1px] bg-[#ece6f0]" />

                    <button
                      data-testid={`button-ver-${promo.id}`}
                      className="w-full bg-[#6750a4] text-white text-sm font-medium leading-5 py-[10px] px-6 rounded-[100px] hover:bg-[#5b44a0] active:bg-[#4f3a8f] transition-colors"
                    >
                      Ver oferta
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoadingPromos && promotions.length > 4 && (
            <div className="flex justify-center mt-8">
              <button
                data-testid="button-ver-mais"
                onClick={() => setShowAllPromos((prev) => !prev)}
                className="flex items-center gap-2 border border-[#6750a4] text-[#6750a4] text-sm font-medium leading-5 px-8 py-[10px] rounded-[100px] hover:bg-[#6750a4]/8 transition-colors"
              >
                {showAllPromos ? "Ver menos" : "Ver mais promoções"}
                <ArrowRight className={`w-4 h-4 transition-transform ${showAllPromos ? "rotate-90" : ""}`} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Depoimentos ── */}
      <section className="w-full" data-testid="testimonials-section">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[220px] py-10">
          <h2
            className="text-black text-[32px] font-normal leading-10 mb-8"
            style={{ fontVariationSettings: "'wdth' 100" }}
            data-testid="testimonials-title"
          >
            Depoimentos
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                data-testid={`card-depoimento-${t.id}`}
                className="bg-[#fef7ff] flex items-start gap-4 pl-4 pr-6 py-3"
              >
                <div className="shrink-0">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    data-testid={`img-avatar-${t.id}`}
                    className="w-14 h-14 object-cover"
                  />
                </div>
                <div className="flex flex-col flex-1 overflow-hidden">
                  <p
                    className="text-[#49454f] text-base font-normal leading-6"
                    style={{ fontVariationSettings: "'wdth' 100" }}
                    data-testid={`text-depoimento-${t.id}`}
                  >
                    {t.text}
                  </p>
                  <p
                    className="text-[#1d1b20] text-base font-medium leading-6 mt-auto"
                    style={{ fontVariationSettings: "'wdth' 100" }}
                    data-testid={`text-nome-${t.id}`}
                  >
                    {t.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Banner 2 ── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: "400px" }}
        data-testid="banner2-section"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src={imgBanner2}
            alt=""
            className="absolute w-full max-w-none object-cover"
            style={{ height: "145.14%", top: "-3.32%" }}
          />
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-black w-full" data-testid="footer">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-4 sm:px-10 lg:px-[220px] py-8">
          <div className="flex flex-col gap-4">
            <div className="h-10 w-[162px] relative">
              <img
                src={imgLogoBrancoFooter}
                alt="Jornada Milhas"
                data-testid="footer-logo"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div
              className="flex flex-col gap-2 text-[#f5f5f5] text-base font-normal leading-6"
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              <p data-testid="footer-horario">
                Horário de atendimento: 08h - 20h (Segunda a Sábado)
              </p>
              <p data-testid="footer-credits">
                Desenvolvido por Alura. Projeto fictício sem fins comerciais.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <p
              className="text-[#f5f5f5] text-base font-normal leading-6"
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              Acesse nossas redes:
            </p>
            <div className="flex items-center gap-2">
              <a
                href="#"
                data-testid="social-whatsapp"
                className="text-white hover:opacity-80 transition-opacity"
              >
                <SiWhatsapp size={32} />
              </a>
              <a
                href="#"
                data-testid="social-instagram"
                className="text-white hover:opacity-80 transition-opacity"
              >
                <SiInstagram size={32} />
              </a>
              <a
                href="#"
                data-testid="social-twitter"
                className="text-white hover:opacity-80 transition-opacity"
              >
                <SiX size={32} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
