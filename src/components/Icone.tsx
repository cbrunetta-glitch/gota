// Resolve um ícone do lucide-react a partir do nome guardado em dados (selos,
// dicas, fontes). Mantemos um mapa explícito — assim o bundler só inclui os
// ícones realmente usados.

import {
  Droplet,
  Droplets,
  ShieldCheck,
  Award,
  Eye,
  Flame,
  FlaskConical,
  Filter,
  Sun,
  CircleDashed,
  Waves,
  Container,
  School,
  MapPin,
  type LucideProps,
} from 'lucide-react'

const MAPA: Record<string, React.ComponentType<LucideProps>> = {
  Droplet,
  Droplets,
  ShieldCheck,
  Award,
  Eye,
  Flame,
  FlaskConical,
  Filter,
  Sun,
  CircleDashed,
  Waves,
  Container,
  School,
  MapPin,
}

export function Icone({ nome, ...props }: { nome: string } & LucideProps) {
  const Componente = MAPA[nome] ?? MapPin
  return <Componente {...props} />
}
