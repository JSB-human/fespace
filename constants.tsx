import React from "react";
import {
  TreePine,
  Database,
  Map,
  GraduationCap,
  Building2,
  Phone,
  Mail,
  MapPin,
  Eye,
  Bug,
  Rose,
} from "lucide-react";
import { ServiceItem, ProjectItem } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    id: "env-survey",
    title: "임상조사 및 주제도 제작",
    description: "전문적인 임직원들이 임상조사 및 주제도 제작을 수행합니다.",
    icon: "TreePine",
    details: [
      "임목축적 및 생장량조사",
      "임상도 정보변경",
      "국가산림자워조사(NFI)",
      "임상판독 및 임상도 제작",
    ],
  },
  {
    id: "db-build",
    title: "산림입지토양환경조사 및 토양도 제작",
    description:
      "전문적인 임직원들이 산림입지토양환경조사 및 토양도 제작을 수행합니다.",
    icon: "Database",
    details: [
      "산림토양·물지도 현장조사",
      "산림입지환경 및 토양조사",
      "항공사진 활용 경계구획 및 주제도 제작",
      "각종 연구목적 토양시료채취",
    ],
  },
  {
    id: "spatial-tech",
    title: "도시숲 실태조사",
    description: "전문적인 임직원들이 도시숲 실태조사를 수행합니다.",
    icon: "Map",
    details: [
      "국민 산림복지를 위한 치유자원 데이터 수집",
      "산림치유효과 규명을 위한 현지조사",
      "산림탄소상쇄사업 등록을 위한 수목 및 토양조사",
    ],
  },
  {
    id: "research",
    title: "특별관리 임산물 조사 및 관리",
    description:
      "전문적인 임직원들이 특별관리 임산물 조사 및 관리를 수행합니다.",
    icon: "Rose",
    details: [
      "산양삼 생산적합성조사 및 생산과정확인",
      "재배지 토양시료 채취 및 임상조사",
      "재배지 시설·관리현황 확인 및 이력조사",
    ],
  },
  {
    id: "research2",
    title: "산림수자원 모니터링",
    description: "전문적인 임직원들이 산림수자원 모니터링을 수행합니다.",
    icon: "Eye",
    details: [
      "산림유역 물순환 시계열 모니터링 및 자료수집",
      "산림수문변화 모니터링",
    ],
  },
  {
    id: "research3",
    title: "산림병해충 예찰ㆍ관리",
    description: "전문적인 임직원들이 산림병해충 예찰ㆍ관리를 수행합니다.",
    icon: "Bug",
    details: [
      "소나무재선충병 무인기 예찰조사",
      "드론촬영을 통한 산림 정사영상 제작",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: "산림물지도 현장조사",
    category: "한국임업진흥원",
    date: "2024",
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "산림수자원유역시험지 시계열 강우 유출 모니터링",
    category: "국립산림과학원",
    date: "2024",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "나눔숲 산림치유자원조사",
    category: "한국산림복지진흥원",
    date: "2024",
    image:
      "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "생활정원의 산림탄소상쇄사업 등록을 위한 수목 및 토양 조사",
    category: "국립세종수목원",
    date: "2024",
    image:
      "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&q=80&w=800",
  },
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  TreePine: <TreePine className="w-8 h-8 text-emerald-600" />,
  Database: <Database className="w-8 h-8 text-blue-600" />,
  Map: <Map className="w-8 h-8 text-indigo-600" />,
  GraduationCap: <GraduationCap className="w-8 h-8 text-amber-600" />,
  Building2: <Building2 className="w-5 h-5" />,
  Phone: <Phone className="w-5 h-5" />,
  Mail: <Mail className="w-5 h-5" />,
  MapPin: <MapPin className="w-5 h-5" />,
  Eye: <Eye className="w-5 h-5" />,
  Bug: <Bug className="w-5 h-5" />,
  Rose: <Rose className="w-5 h-5" />,
};
