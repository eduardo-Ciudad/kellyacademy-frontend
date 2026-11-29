import {
  CalendarDays,
  ChartColumn,
  Clapperboard,
  Landmark,
  Lightbulb,
  Scale,
  User,
  type LucideIcon,
} from 'lucide-react';
import type { TipoEntidade } from '@/types/api';

export type RepertorioTipoVisual = {
  icone: LucideIcon;
  classeTile: string;
  classeRotulo: string;
};

export const REPERTORIO_TIPO_VISUAL: Record<
  TipoEntidade,
  RepertorioTipoVisual
> = {
  LEGAL_SOURCE: {
    icone: Scale,
    classeTile: 'bg-c1-bg text-c1',
    classeRotulo: 'text-c1',
  },
  PERSON: {
    icone: User,
    classeTile: 'bg-c2-bg text-c2',
    classeRotulo: 'text-c2',
  },
  CULTURAL_WORK: {
    icone: Clapperboard,
    classeTile: 'bg-c3-bg text-c3',
    classeRotulo: 'text-c3',
  },
  CONCEPT: {
    icone: Lightbulb,
    classeTile: 'bg-c4-bg text-c4',
    classeRotulo: 'text-c4',
  },
  EVIDENCE: {
    icone: ChartColumn,
    classeTile: 'bg-c5-bg text-c5',
    classeRotulo: 'text-c5',
  },
  INSTITUTION: {
    icone: Landmark,
    classeTile: 'bg-surface-2 text-text-2',
    classeRotulo: 'text-text-2',
  },
  EVENT: {
    icone: CalendarDays,
    classeTile: 'bg-surface-2 text-text-2',
    classeRotulo: 'text-text-2',
  },
};
