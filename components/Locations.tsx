import { Car, Clock, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { LOCATIONS } from "@/lib/data";

export function Locations() {
  return (
    <section id="unidades" className="relative bg-black py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Unidades"
          title="Encontre a KeBronze mais perto de você"
          className="mb-16 sm:mb-20"
        />

        <StaggerGroup className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {LOCATIONS.map((loc) => (
            <StaggerItem key={loc.name} direction="up">
              <div className="overflow-hidden rounded-2xl glass-panel">
                {loc.mapEmbedSrc ? (
                  <div className="aspect-[16/9] w-full grayscale-[0.3] contrast-[1.05] sepia-[0.15]">
                    <iframe
                      src={loc.mapEmbedSrc}
                      title={`Mapa - ${loc.name}`}
                      className="h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <ImagePlaceholder ratio="wide" label={loc.name} />
                )}
                <div className="flex flex-col gap-4 p-7">
                  <h3 className="font-display text-xl text-cream sm:text-2xl">
                    {loc.name}
                  </h3>
                  <div className="flex items-start gap-3 text-sm text-cream-dim">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    {loc.address}
                  </div>
                  <div className="flex items-start gap-3 text-sm text-cream-dim">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    {loc.hours}
                  </div>
                  <div className="flex items-start gap-3 text-sm text-cream-dim">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    {loc.phone}
                  </div>
                  {loc.note && (
                    <div className="flex items-start gap-3 text-sm text-cream-dim">
                      <Car className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                      {loc.note}
                    </div>
                  )}
                  {loc.mapUrl && (
                    <a
                      href={loc.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      className="mt-1 inline-flex w-fit items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-300 transition-colors hover:text-gold-200"
                    >
                      Ver no Google Maps
                      <MapPin className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
