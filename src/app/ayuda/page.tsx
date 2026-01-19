import { Heart, Phone, ExternalLink, Users, Shield, DollarSign, Package, Home, Droplets, AlertTriangle } from 'lucide-react';
import TarjetaDonacion from '@/components/TarjetaDonacion';
import type { OrganizacionAyuda } from '@/lib/types';

const organizaciones: OrganizacionAyuda[] = [
  {
    nombre: 'Bomberos de Chile',
    descripcion: 'Cuerpo de Bomberos, primera linea en combate de incendios. Puedes donar equipamiento y recursos.',
    url: 'https://www.bomberos.cl/donaciones',
    tipo: 'emergencia',
    telefono: '132',
  },
  {
    nombre: 'Cruz Roja Chilena',
    descripcion: 'Ayuda humanitaria, albergues, atencion de primeros auxilios y apoyo psicologico a damnificados.',
    url: 'https://www.cruzroja.cl/',
    tipo: 'donacion',
  },
  {
    nombre: 'Desafio Levantemos Chile',
    descripcion: 'Fundacion enfocada en emergencias y reconstruccion. Campanas activas para damnificados por incendios.',
    url: 'https://www.desafiolevantemoschile.cl/',
    tipo: 'donacion',
  },
  {
    nombre: 'Un Techo para Chile',
    descripcion: 'Construccion de viviendas de emergencia para familias que perdieron sus hogares.',
    url: 'https://www.techo.org/chile/',
    tipo: 'voluntariado',
  },
  {
    nombre: 'Fundacion Las Rosas',
    descripcion: 'Apoyo a adultos mayores afectados por la emergencia en la region de Valparaiso.',
    url: 'https://www.fundacionlasrosas.cl/',
    tipo: 'donacion',
  },
  {
    nombre: 'Hogar de Cristo',
    descripcion: 'Atencion a personas en situacion de vulnerabilidad afectadas por los incendios.',
    url: 'https://www.hogardecristo.cl/',
    tipo: 'donacion',
  },
  {
    nombre: 'SENAPRED',
    descripcion: 'Servicio Nacional de Prevencion y Respuesta ante Desastres. Informacion oficial sobre evacuaciones y alertas.',
    url: 'https://senapred.cl/',
    tipo: 'informacion',
  },
  {
    nombre: 'Municipalidad de Valparaiso',
    descripcion: 'Centros de acopio y ayuda directa a damnificados de la comuna.',
    url: 'https://www.munivalparaiso.cl/',
    tipo: 'voluntariado',
  },
];

const formasDeAyudar = [
  {
    icono: DollarSign,
    titulo: 'Donaciones Monetarias',
    descripcion: 'La forma mas efectiva de ayudar. Permite a las organizaciones comprar exactamente lo que se necesita.',
    color: 'text-green-400 bg-green-500/20',
  },
  {
    icono: Package,
    titulo: 'Donaciones en Especie',
    descripcion: 'Agua, alimentos no perecederos, ropa, articulos de higiene. Consulta los centros de acopio.',
    color: 'text-blue-400 bg-blue-500/20',
  },
  {
    icono: Users,
    titulo: 'Voluntariado',
    descripcion: 'Ayuda en albergues, distribucion de insumos, apoyo logistico. Inscribete en organizaciones oficiales.',
    color: 'text-purple-400 bg-purple-500/20',
  },
  {
    icono: Droplets,
    titulo: 'Donacion de Sangre',
    descripcion: 'Los bancos de sangre necesitan donantes. Acude a hospitales o centros de donacion.',
    color: 'text-red-400 bg-red-500/20',
  },
];

export default function AyudaPage() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <Heart className="h-8 w-8 text-red-500" />
            <h1 className="text-3xl font-bold text-white">Como Ayudar</h1>
          </div>
          <p className="mt-2 text-gray-400">
            Informacion sobre como colaborar con los afectados por los incendios forestales
          </p>
        </div>

        {/* Numeros de emergencia destacados */}
        <div className="mb-8 rounded-xl border border-red-500/30 bg-gradient-to-r from-red-950/50 to-orange-950/50 p-6">
          <div className="mb-4 flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-red-400" />
            <h2 className="text-xl font-bold text-white">Numeros de Emergencia</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-[#1a1a1a] p-4 text-center">
              <Phone className="mx-auto mb-2 h-6 w-6 text-red-400" />
              <p className="text-2xl font-bold text-red-400">132</p>
              <p className="text-sm text-gray-400">Bomberos</p>
            </div>
            <div className="rounded-lg bg-[#1a1a1a] p-4 text-center">
              <Phone className="mx-auto mb-2 h-6 w-6 text-blue-400" />
              <p className="text-2xl font-bold text-blue-400">131</p>
              <p className="text-sm text-gray-400">SAMU (Ambulancia)</p>
            </div>
            <div className="rounded-lg bg-[#1a1a1a] p-4 text-center">
              <Phone className="mx-auto mb-2 h-6 w-6 text-green-400" />
              <p className="text-2xl font-bold text-green-400">133</p>
              <p className="text-sm text-gray-400">Carabineros</p>
            </div>
            <div className="rounded-lg bg-[#1a1a1a] p-4 text-center">
              <Phone className="mx-auto mb-2 h-6 w-6 text-amber-400" />
              <p className="text-2xl font-bold text-amber-400">600 360 7777</p>
              <p className="text-sm text-gray-400">Fono SENAPRED</p>
            </div>
          </div>
        </div>

        {/* Formas de ayudar */}
        <div className="mb-8">
          <h2 className="mb-6 text-xl font-bold text-white">Formas de Colaborar</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {formasDeAyudar.map((forma, index) => {
              const Icon = forma.icono;
              return (
                <div
                  key={index}
                  className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6"
                >
                  <div className={`mb-4 inline-flex rounded-lg p-3 ${forma.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-semibold text-white">{forma.titulo}</h3>
                  <p className="text-sm text-gray-400">{forma.descripcion}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Organizaciones */}
        <div className="mb-8">
          <h2 className="mb-6 text-xl font-bold text-white">Organizaciones de Ayuda</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {organizaciones.map((org, index) => (
              <TarjetaDonacion key={index} organizacion={org} />
            ))}
          </div>
        </div>

        {/* Que donar y que no */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* Que donar */}
          <div className="rounded-xl border border-green-500/30 bg-green-950/30 p-6">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-green-300">
              <Package className="h-5 w-5" />
              Que Se Necesita
            </h3>
            <ul className="space-y-2 text-sm text-green-200/80">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400"></span>
                Agua embotellada y bebidas hidratantes
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400"></span>
                Alimentos no perecederos (enlatados, cereales, galletas)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400"></span>
                Articulos de higiene personal (jabon, pasta dental, toallas)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400"></span>
                Panales y formula para bebes
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400"></span>
                Ropa y zapatos en buen estado
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400"></span>
                Frazadas, sabanas y colchonetas
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400"></span>
                Medicamentos basicos (previa consulta)
              </li>
            </ul>
          </div>

          {/* Que NO donar */}
          <div className="rounded-xl border border-red-500/30 bg-red-950/30 p-6">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-red-300">
              <AlertTriangle className="h-5 w-5" />
              Por Favor, Evitar Donar
            </h3>
            <ul className="space-y-2 text-sm text-red-200/80">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-400"></span>
                Ropa en mal estado o sucia
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-400"></span>
                Alimentos perecederos o vencidos
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-400"></span>
                Medicamentos vencidos o sin rotular
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-400"></span>
                Articulos electronicos danados
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-400"></span>
                Objetos que no sean de primera necesidad
              </li>
            </ul>
            <p className="mt-4 text-xs text-red-300/60">
              Las donaciones inapropiadas generan costos adicionales de clasificacion y desecho.
            </p>
          </div>
        </div>

        {/* Nota final */}
        <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <Shield className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Dona de Forma Segura</h3>
              <p className="mt-1 text-sm text-gray-400">
                Verifica siempre que las organizaciones sean legitimas antes de donar. 
                Prefiere transferencias a cuentas oficiales verificadas y evita entregar dinero en efectivo a desconocidos. 
                Si deseas ser voluntario, inscribete solo a traves de canales oficiales para garantizar tu seguridad y la de los damnificados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
