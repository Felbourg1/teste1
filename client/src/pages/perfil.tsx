import { useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/context/AuthContext";
import { PromotionCard } from "@/components/PromotionCard";
import { LogOut, ShoppingBag } from "lucide-react";
import { SiWhatsapp, SiInstagram, SiX } from "react-icons/si";
import type { Promotion } from "@shared/schema";

const imgLogoBranco =
  "https://www.figma.com/api/mcp/asset/f263c944-f203-4bec-a489-927907f35d8e";
const imgLogoBrancoFooter =
  "https://www.figma.com/api/mcp/asset/d122fc74-02f0-4dfa-8bf4-e8ababb64b37";

export default function Perfil() {
  const { user, isLoading, logout } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      setLocation("/");
    }
  }, [user, isLoading, setLocation]);

  const { data: promotions = [] } = useQuery<Promotion[]>({
    queryKey: ["/api/promotions"],
  });

  async function handleLogout() {
    await logout();
    setLocation("/");
  }

  const initial = user?.name?.charAt(0).toUpperCase() || user?.username?.charAt(0).toUpperCase() || "U";

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#6750a4] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Roboto', sans-serif" }}>
      <header className="bg-black w-full" data-testid="perfil-header">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-4 sm:px-10 lg:px-[220px] py-4">
          <div className="h-10 w-[162px] relative shrink-0">
            <img
              src={imgLogoBranco}
              alt="Jornada Milhas"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>
          <nav className="flex items-center gap-10">
            <button className="text-white text-base font-medium leading-6 hover:opacity-80 transition-opacity">
              Vender milhas
            </button>
            <button className="text-white text-base font-medium leading-6 hover:opacity-80 transition-opacity">
              Sobre
            </button>
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-full bg-[#eaddff] flex items-center justify-center shrink-0"
                data-testid="perfil-avatar"
                title={user.name || user.username}
              >
                <span className="text-[#6750a4] font-semibold text-base leading-none">
                  {initial}
                </span>
              </div>
              <button
                onClick={handleLogout}
                data-testid="btn-sair"
                className="flex items-center gap-2 border border-[#79747e] text-[#6750a4] text-sm font-medium leading-5 px-4 py-[10px] rounded-[100px] hover:bg-[#6750a4]/5 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sair
              </button>
            </div>
          </nav>
        </div>
      </header>

      <section className="w-full bg-[#f5f0ff] py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[220px]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#6750a4] flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-2xl leading-none">{initial}</span>
            </div>
            <div>
              <h1 className="text-[#1d1b20] text-[32px] font-normal leading-10">
                Olá, {user.name || user.username}!
              </h1>
              <p className="text-[#49454f] text-base">
                Bem-vindo de volta à Jornada Milhas
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[220px]">
          <h2
            className="text-black text-[32px] font-normal leading-10 mb-6"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            Minhas últimas compras
          </h2>
          <div className="bg-[#f5f0ff] rounded-[16px] p-10 flex flex-col items-center gap-4 text-center">
            <ShoppingBag className="w-12 h-12 text-[#6750a4] opacity-40" />
            <p className="text-[#49454f] text-base">
              Você ainda não tem compras registradas.
            </p>
            <p className="text-[#79747e] text-sm">
              Explore nossas promoções e encontre sua próxima aventura!
            </p>
            <button
              data-testid="btn-buscar-passagens"
              onClick={() => setLocation("/busca")}
              className="mt-2 bg-[#6750a4] text-white text-sm font-medium leading-5 px-6 py-3 rounded-[100px] hover:opacity-90 transition-opacity"
            >
              Buscar passagens
            </button>
          </div>
        </div>
      </section>

      <section className="w-full pb-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[220px]">
          <h2
            className="text-black text-[32px] font-normal leading-10 mb-8"
            style={{ fontVariationSettings: "'wdth' 100" }}
            data-testid="perfil-promotions-title"
          >
            Ofertas para você
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {promotions.slice(0, 4).map((promo) => (
              <PromotionCard key={promo.id} promo={promo} />
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-black w-full" data-testid="perfil-footer">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-[220px] py-16 flex items-center justify-between">
          <div className="h-10 w-[162px] relative shrink-0">
            <img
              src={imgLogoBrancoFooter}
              alt="Jornada Milhas"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>
          <div className="flex items-center gap-6">
            <SiWhatsapp className="w-6 h-6 text-white hover:text-[#6750a4] cursor-pointer transition-colors" />
            <SiInstagram className="w-6 h-6 text-white hover:text-[#6750a4] cursor-pointer transition-colors" />
            <SiX className="w-6 h-6 text-white hover:text-[#6750a4] cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>
    </div>
  );
}
