import {
  Cpu,
  Database,
  BrainCircuit,
  Hammer,
  MessagesSquare,
  Scale,
  Eye,
  Users,
  HeartHandshake,
  Compass,
  BookOpen,
  FlaskConical,
  type LucideIcon,
} from "lucide-react";
import type { Area, Axis } from "./content";

export const AREA_ICON: Record<Area, LucideIcon> = {
  "컴퓨팅과 인공지능": Cpu,
  "지식과 데이터": Database,
  "지능과 알고리즘": BrainCircuit,
  "인공지능 설계와 구현": Hammer,
  "인공지능과 상호작용": MessagesSquare,
  "사회와 인공지능": Scale,
};

export const AXIS_ICON: Record<Axis, LucideIcon> = {
  이해: Eye,
  협력: Users,
  가치: HeartHandshake,
};

export const PILLAR_ICON = {
  framework: Compass,
  curriculum: BookOpen,
  practice: FlaskConical,
};
