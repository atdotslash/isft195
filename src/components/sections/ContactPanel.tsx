"use client";

import React, { useState } from "react";
import { MapPin, Mail, Clock, Send, AlertCircle, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";

export const ContactPanel: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Consulta de Ingreso",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Information & Map Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1">
                Atención Institucional
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] tracking-tight">
                Canales Oficiales de Contacto
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Para consultas sobre la oferta académica, requisitos de admisión e información institucional, ponete en contacto con nuestra secretaría.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="p-2.5 rounded-lg bg-blue-100 text-blue-800 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <strong className="text-xs font-bold uppercase text-slate-500 block">Ubicación Institucional</strong>
                  <p className="text-sm font-semibold text-[#0A2540] mt-0.5">{siteConfig.location.addressPlaceholder}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="p-2.5 rounded-lg bg-blue-100 text-blue-800 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <strong className="text-xs font-bold uppercase text-slate-500 block">Horario de Atención Provisorio</strong>
                  <p className="text-sm font-semibold text-[#0A2540] mt-0.5">{siteConfig.contact.attentionHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="p-2.5 rounded-lg bg-blue-100 text-blue-800 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <strong className="text-xs font-bold uppercase text-slate-500 block">Correo Institucional (Provisorio)</strong>
                  <p className="text-sm font-semibold text-[#0A2540] mt-0.5">{siteConfig.contact.emailPlaceholder}</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder Panel */}
            <div className="p-6 rounded-xl bg-[#0A2540] text-white border border-blue-900 space-y-3">
              <div className="flex items-center gap-2 text-blue-300 font-semibold text-xs uppercase tracking-wider">
                <MapPin className="h-4 w-4" />
                <span>Lima · Partido de Zárate · Provincia de Buenos Aires</span>
              </div>
              <p className="text-xs text-slate-300">
                Ubicado estratégicamente en la localidad de Lima para facilitar el acceso de estudiantes y la articulación con el corredor productivo regional.
              </p>
              <div className="h-40 w-full rounded-lg bg-slate-800/80 border border-slate-700/60 flex items-center justify-center p-4 text-center">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-blue-400 block">ISFT N.º 195 (CUE 0622098)</span>
                  <span className="text-[11px] text-slate-400 block">Mapa Interactivo OpenStreetMap — Lima, Zárate</span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Contact Form Column */}
          <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="border-b border-slate-200 pb-4 mb-6">
                <h3 className="text-xl font-bold text-[#0A2540]">
                  Enviar una Consulta Institucional
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Formulario visual de orientación para el público general.
                </p>
              </div>

              {submitted ? (
                <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    <h4 className="font-bold text-base">Consulta Registrada en Prototipo</h4>
                  </div>
                  <p className="text-xs leading-relaxed text-emerald-800">
                    Gracias por tu interés en el ISFT N.º 195. En esta versión preliminar del portal, los datos enviados son demostrativos. Para consultas oficiales urgentes, por favor comunicate a través de los canales informados en secretaría.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" size="sm">
                    Enviar otra consulta
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                        Nombre y Apellido *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej: María González"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white text-slate-900"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ejemplo@correo.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      Asunto de Consulta
                    </label>
                    <select
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white text-slate-900"
                    >
                      <option value="Consulta de Ingreso">Consulta de Ingreso / Requisitos</option>
                      <option value="Oferta Académica">Dudas sobre Oferta Académica</option>
                      <option value="Vinculación Industrial">Vinculación Industrial / Prácticas</option>
                      <option value="Otra Consulta">Otra Consulta Institucional</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      Mensaje / Consulta *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Escribí tu consulta aquí..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white text-slate-900"
                    />
                  </div>

                  <div className="pt-2">
                    <Button type="submit" variant="primary" size="md" className="w-full gap-2">
                      <Send className="h-4 w-4" />
                      <span>Enviar consulta</span>
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Disclaimer */}
            <div className="mt-6 pt-4 border-t border-slate-200 flex items-start gap-2 text-slate-500 text-xs">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Nota Provisoria:</strong> Este formulario constituye una demostración de interfaz pública para la versión MVP del portal. No recolecta ni almacena datos personales sensibles.
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
