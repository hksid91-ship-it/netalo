import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { nav, zones, services, contact } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink pt-20">
      <div className="mx-auto max-w-content px-6 pb-10 lg:px-10">
        <div className="grid grid-cols-2 gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-5">
          <div className="col-span-2">
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Nettoyage professionnel premium en Île-de-France : chantiers, copropriétés,
              bureaux et locaux professionnels.
            </p>
            <div className="mt-6 space-y-2 text-sm text-white/70">
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-fresh">
                <Phone size={14} /> {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-fresh">
                <Mail size={14} /> {contact.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin size={14} /> {contact.city}
              </p>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Liens rapides</h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-fresh">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Services</h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              {services.slice(0, 5).map((s) => (
                <li key={s.title}>{s.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Zones d'intervention</h4>
            <ul className="flex flex-wrap gap-x-2 gap-y-2.5 text-sm text-white/60">
              {zones.slice(0, 6).map((z) => (
                <li key={z}>{z}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {year} Netalo. Tous droits réservés.</p>
          <a href="#" className="hover:text-fresh">Mentions légales</a>
        </div>
      </div>
    </footer>
  );
}
