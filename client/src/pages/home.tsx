import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, ArrowRight, Plane } from "lucide-react";

const promotions = [
  {
    id: 1,
    title: "Machu Picchu, Peru",
    location: "América do Sul",
    price: "45.000",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600&q=80",
    tag: "Mais Procurado",
  },
  {
    id: 2,
    title: "Paris, França",
    location: "Europa",
    price: "62.000",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80",
    tag: "Oferta Especial",
  },
  {
    id: 3,
    title: "Tóquio, Japão",
    location: "Ásia",
    price: "78.000",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80",
    tag: "Imperdível",
  },
  {
    id: 4,
    title: "Santorini, Grécia",
    location: "Europa",
    price: "55.000",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
    tag: "Promoção",
  },
  {
    id: 5,
    title: "Bali, Indonésia",
    location: "Ásia",
    price: "38.000",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
    tag: "Mais Procurado",
  },
  {
    id: 6,
    title: "Nova York, EUA",
    location: "América do Norte",
    price: "52.000",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80",
    tag: "Destaque",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex items-center gap-2" data-testid="logo">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <Plane className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">
              Jornada<span className="text-primary">Milhas</span>
            </span>
          </div>

          {/* Nav links */}
          <nav className="flex items-center gap-2">
            <button
              data-testid="nav-vender-milhas"
              className="text-white/80 text-sm font-medium px-4 py-2 rounded-md transition-colors hover:text-white"
            >
              Vender Milhas
            </button>
            <button
              data-testid="nav-sobre"
              className="text-white/80 text-sm font-medium px-4 py-2 rounded-md transition-colors hover:text-white"
            >
              Sobre
            </button>
            <Button
              data-testid="nav-cadastre-se"
              className="bg-primary text-white border-primary-border text-sm font-semibold px-5"
            >
              Cadastre-se
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: "580px" }}
        data-testid="hero-section"
      >
        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1600&q=85"
          alt="Machu Picchu"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Dark gradient wash for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 gap-6">
          <Badge
            className="bg-highlight/90 text-highlight-foreground border-none text-xs font-semibold uppercase tracking-widest px-4 py-1"
            data-testid="hero-badge"
          >
            Voe mais longe com suas milhas
          </Badge>

          <h1
            className="text-white font-bold leading-tight max-w-3xl"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
            data-testid="hero-title"
          >
            Compartilhe milhas,<br />
            <span className="text-primary" style={{ filter: "brightness(1.3)" }}>
              compartilhe o mundo
            </span>
          </h1>

          <p className="text-white/80 text-lg max-w-xl leading-relaxed" data-testid="hero-subtitle">
            Encontre as melhores promoções de viagem e transforme suas milhas em experiências inesquecíveis.
          </p>

          <div className="flex items-center gap-3 mt-2 flex-wrap justify-center">
            <Button
              size="lg"
              className="bg-primary text-white border-primary-border px-8 font-semibold text-base"
              data-testid="hero-cta-primary"
            >
              Ver Promoções
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 text-white backdrop-blur-sm bg-white/10 px-8 font-semibold text-base"
              data-testid="hero-cta-secondary"
            >
              Vender Milhas
            </Button>
          </div>
        </div>
      </section>

      {/* Promotions section */}
      <section className="max-w-7xl mx-auto px-6 py-16" data-testid="promotions-section">

        {/* Section header */}
        <div className="flex flex-col items-center text-center gap-3 mb-12">
          <Badge
            className="bg-primary/10 text-primary border-primary/20 text-xs font-semibold uppercase tracking-widest px-4 py-1"
            data-testid="promotions-badge"
          >
            Promoções Exclusivas
          </Badge>
          <h2 className="text-3xl font-bold text-foreground" data-testid="promotions-title">
            Destinos em destaque
          </h2>
          <p className="text-muted-foreground text-base max-w-md" data-testid="promotions-subtitle">
            Aproveite as melhores ofertas e viaje pelo mundo gastando menos milhas do que imagina.
          </p>
        </div>

        {/* Cards grid 3x2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {promotions.map((promo) => (
            <div
              key={promo.id}
              data-testid={`card-promo-${promo.id}`}
              className="hover-elevate rounded-lg cursor-pointer group"
            >
              <Card className="overflow-visible rounded-lg border border-card-border bg-card">
                {/* Card image */}
                <div className="relative rounded-t-lg overflow-hidden" style={{ height: "200px" }}>
                  <img
                    src={promo.image}
                    alt={promo.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    data-testid={`img-promo-${promo.id}`}
                  />
                  {/* Tag badge over image */}
                  <div className="absolute top-3 left-3">
                    <Badge
                      className="bg-highlight text-highlight-foreground border-none text-xs font-semibold px-2.5 py-0.5"
                      data-testid={`badge-promo-${promo.id}`}
                    >
                      {promo.tag}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4 flex flex-col gap-3">
                  {/* Location */}
                  <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium">
                    <MapPin className="w-3 h-3" />
                    <span data-testid={`text-location-${promo.id}`}>{promo.location}</span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-foreground font-bold text-base leading-snug"
                    data-testid={`text-title-${promo.id}`}
                  >
                    {promo.title}
                  </h3>

                  {/* Price + button */}
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <div>
                      <span className="text-xs text-muted-foreground">a partir de</span>
                      <div className="flex items-baseline gap-1">
                        <span
                          className="text-xl font-extrabold text-primary leading-none"
                          data-testid={`text-price-${promo.id}`}
                        >
                          {promo.price}
                        </span>
                        <span className="text-xs text-muted-foreground font-medium">milhas</span>
                      </div>
                    </div>

                    <Button
                      size="sm"
                      className="bg-primary text-primary-foreground border-primary-border font-semibold text-xs px-4"
                      data-testid={`button-detalhes-${promo.id}`}
                    >
                      Detalhes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Load more / see all */}
        <div className="flex justify-center mt-10">
          <Button
            size="lg"
            variant="outline"
            className="px-10 font-semibold text-sm"
            data-testid="button-ver-todas"
          >
            Ver todas as promoções
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white/60 text-center py-6 text-sm mt-4">
        <p data-testid="footer-text">© 2026 JornadaMilhas. Todos os direitos reservados.</p>
      </footer>

    </div>
  );
}
