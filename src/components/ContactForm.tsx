import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Lock, Send, Timer, FileText } from "lucide-react";
import AnimatedButton from "./animations/AnimatedButton";
import { prestationTypes } from "@/lib/site";

const fieldClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-all duration-200 placeholder:text-slate/60 focus:border-fresh focus:ring-4 focus:ring-fresh/10";

const labelClass = "mb-1.5 block text-sm font-medium text-ink/80";

type Status = "idle" | "submitting" | "success";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    window.setTimeout(() => setStatus("success"), 1100);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-lift lg:p-10">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-fresh/10 text-fresh">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="font-display text-xl font-bold text-ink">Demande envoyée</h3>
            <p className="mt-2 max-w-sm text-sm text-slate">
              Merci, votre demande a bien été enregistrée. Notre équipe revient vers vous
              rapidement avec un devis personnalisé.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            <div>
              <label className={labelClass} htmlFor="nom">Nom</label>
              <input id="nom" name="nom" required className={fieldClass} placeholder="Votre nom" />
            </div>
            <div>
              <label className={labelClass} htmlFor="entreprise">Entreprise</label>
              <input id="entreprise" name="entreprise" className={fieldClass} placeholder="Nom de votre entreprise" />
            </div>
            <div>
              <label className={labelClass} htmlFor="telephone">Téléphone</label>
              <input id="telephone" name="telephone" type="tel" required className={fieldClass} placeholder="06 12 34 56 78" />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required className={fieldClass} placeholder="vous@entreprise.fr" />
            </div>
            <div>
              <label className={labelClass} htmlFor="prestation">Type de prestation</label>
              <select id="prestation" name="prestation" required className={fieldClass} defaultValue="">
                <option value="" disabled>Sélectionnez une prestation</option>
                {prestationTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="ville">Ville</label>
              <input id="ville" name="ville" required className={fieldClass} placeholder="Plaisir, Paris..." />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className={fieldClass}
                placeholder="Décrivez votre besoin en quelques mots"
              />
            </div>

            <div className="sm:col-span-2">
              <AnimatedButton
                type="submit"
                variant="primary"
                disabled={status === "submitting"}
                className="w-full"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    Envoyer ma demande
                    <Send size={16} />
                  </>
                )}
              </AnimatedButton>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-xs text-slate sm:col-span-2">
              <span className="flex items-center gap-1.5"><Timer size={14} className="text-fresh" /> Réponse rapide</span>
              <span className="flex items-center gap-1.5"><FileText size={14} className="text-fresh" /> Devis personnalisé</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-fresh" /> Intervention en Île-de-France</span>
              <span className="flex items-center gap-1.5"><Lock size={14} className="text-fresh" /> Données confidentielles</span>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
