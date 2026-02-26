/**
 * PromotionCard
 *
 * Figma reference: https://www.figma.com/design/QMdTE6OlZEMtkTnv0TXpyg/Replit---Jornada-Milhas?node-id=237-6111
 *
 * Design decisions (diverge from original Figma):
 * ─────────────────────────────────────────────────────────────────
 * SHAPE & LAYOUT
 *   - border-radius: 16px  (Figma original: 12px)
 *   - grid layout: 2 columns (Figma: 3 columns)
 *   - image height: 260px   (Figma: full-card tall image only)
 *   - card direction: vertical (image top → content bottom)
 *
 * IMAGE AREA (top 260px)
 *   - Full-width cover image with gradient overlay (bottom-to-top, black 60% → transparent)
 *   - Orange pill badge "PROMOÇÃO" — top-left, color #f97316, radius 100px
 *   - Destination name overlaid bottom-left in white bold text (21px)
 *   - Country name overlaid bottom-right in white/90 with MapPin icon
 *
 * CONTENT AREA (padding: 20px / p-5)
 *   - Left column: "a partir de" label (11px, uppercase, #79747e) + price (28px bold, orange #f97316)
 *   - Vertical divider: 1px solid #ece6f0
 *   - Right column: date, people count, location — each with a purple (#6750a4) lucide icon, 12px gray text
 *   - Horizontal rule: 1px #ece6f0
 *   - CTA button: full-width, purple #6750a4, pill shape (radius 100px), "Ver oferta"
 *
 * COLORS
 *   - Card background: #f0edf4  (light purple-gray, contrasts with white page background)
 *   - Primary / button: #6750a4
 *   - Accent / price: #f97316  (orange highlight — --highlight in CSS vars)
 *   - Text muted: #79747e, #49454f
 *   - Divider: #ece6f0
 *
 * INTERACTION
 *   - Hover: shadow-lg + translateY(-4px), transition 300ms
 * ─────────────────────────────────────────────────────────────────
 */

import { CalendarDays, MapPin, Users } from "lucide-react";
import type { Promotion } from "@shared/schema";

function formatPrice(price: string) {
  return `R$ ${Number(price).toLocaleString("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

function formatDate(dateStr: string) {
  const [year, month, day] = dateStr.split("-");
  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day)
  ).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

interface PromotionCardProps {
  promo: Promotion;
}

export function PromotionCard({ promo }: PromotionCardProps) {
  return (
    <div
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
          <div
            className="flex items-center gap-1 text-white/90 text-xs shrink-0 ml-2"
            data-testid={`text-location-${promo.id}`}
          >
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
            <div
              className="flex items-center gap-1.5"
              data-testid={`text-date-${promo.id}`}
            >
              <CalendarDays className="w-3.5 h-3.5 text-[#6750a4] shrink-0" />
              <span className="truncate">{formatDate(promo.date)}</span>
            </div>
            <div
              className="flex items-center gap-1.5"
              data-testid={`text-people-${promo.id}`}
            >
              <Users className="w-3.5 h-3.5 text-[#6750a4] shrink-0" />
              <span>
                {promo.people} {promo.people === 1 ? "pessoa" : "pessoas"}
              </span>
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
  );
}
