"use client";

import React from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { Calendar } from "lucide-react";

interface Project {
  organization: string;
  title: string;
  month?: string;
}

interface YearProjects {
  year: string;
  projects: Project[];
}

const achievements: YearProjects[] = [
  {
    year: "2024",
    projects: [
      {
        organization: "한국임업진흥원",
        title: "2024년 산림물지도 현장조사",
      },
      {
        organization: "한국임업진흥원",
        title: "2024년 임상도 현행화 구축(하)",
      },
      {
        organization: "한국임업진흥원",
        title: "산림자원조사 현장검증 및 오류분석",
      },
      {
        organization: "한국임업진흥원",
        title: "2024년 산림토양 산성화 모니터링",
      },
      {
        organization: "한국임업진흥원",
        title: "산림물지도-산사태물리모델 연계 시범조사",
      },
      {
        organization: "국립산림과학원",
        title: "산림수자원유역시험지 시계열 강우 유출 모니터링",
      },
      {
        organization: "한국산림복지진흥원",
        title: "나눔숲 산림치유자원조사",
      },
      {
        organization: "국립세종수목원",
        title: "생활정원의 산림탄소상쇄사업 등록을 위한 수목 및 토양 조사",
      },
    ],
  },
  {
    year: "2023",
    projects: [
      {
        organization: "한국임업진흥원",
        title: "2023년 소나무재선충병 무인항공기 예찰조사(추가 영상분석)",
      },
      {
        organization: "국립세종수목원",
        title: "생활정원의 산림탄소상쇄사업 등록을 위한 수목 및 토양 조사",
      },
      {
        organization: "한국임업진흥원",
        title: "2023년 소나무재선충병 무인항공기 예찰조사(4권역)",
      },
      {
        organization: "한국임업진흥원",
        title: "산림자원조사 현장검증 및 오류분석",
      },
      {
        organization: "국립산림과학원",
        title: "조림시험지 조성관리 및 조림목 생육특성 조사",
      },
      {
        organization: "한국임업진흥원",
        title: "2023년 산림토양·물지도 현장조사",
      },
      {
        organization: "한국산림복지진흥원",
        title: "나눔숲 산림치유자원조사",
      },
      {
        organization: "국립산림과학원",
        title: "산림수자원 유역시험지 시계열 강우-유출 모니터링",
      },
      {
        organization: "한국임업진흥원",
        title: "간벌과 수확벌채 영향 구명을 위한 현지 조사 연구",
      },
    ],
  },
  {
    year: "2022",
    projects: [
      {
        organization: "한국임업진흥원",
        title: "2022년 소나무재선충병 무인항공기 예찰조사",
      },
      {
        organization: "한국임업진흥원",
        title: "2022년 임상도제작 현장조사",
      },
      {
        organization: "한국임업진흥원",
        title: "간벌과 수확벌채 영향 구명을 위한 현지 조사 연구",
      },
      {
        organization: "한국임업진흥원",
        title: "2022년 산림토양 물지도 현장조사",
      },
      {
        organization: "국립산림과학원",
        title: "산림수자원 유역시험지 시계열 강우-유출 모니터링",
      },
      {
        organization: "한국임업진흥원",
        title: "2022년 산림자원조사 품질관리 지원",
      },
      {
        organization: "한국산림복지진흥원",
        title: "2022년 산림치유자원조사",
      },
      {
        organization: "국립산림과학원",
        title: "산림기후대별 산림수문 변화모니터링",
      },
      {
        organization: "국립수목원",
        title: "2022년 광릉숲길 운영·관리 위탁용역",
      },
    ],
  },
  {
    year: "2021",
    projects: [
      {
        organization: "한국임업진흥원",
        title: "소나무재선충병 무인기 예찰조사(추가 영상분석)",
        month: "11",
      },
      {
        organization: "한국임업진흥원",
        title: "소나무재선충병 무인기 예찰조사(영상분석)",
        month: "08",
      },
      {
        organization: "국립수목원",
        title: "광릉숲의 생태, 사회 기능 증진을 위한 완충지역 관리모형 제안",
        month: "07",
      },
      {
        organization: "한국임업진흥원",
        title: "2020~2021년 국가산림공간정보 조사구축(장기2차)",
        month: "07",
      },
      {
        organization: "한국임업진흥원",
        title: "2021년 산림자원조사 품질관리 및 분석지원",
        month: "07",
      },
      {
        organization: "한국임업진흥원",
        title: "2021년 특별관리임산물 생산적합성조사 및 생산과정확인",
        month: "06",
      },
      {
        organization: "국립산림과학원",
        title: "전국 산림유역 물순환 모니터링 및 자료수집",
        month: "04",
      },
      {
        organization: "한국산림복지진흥원",
        title: "2021년 산림치유자원조사 용역",
        month: "03",
      },
    ],
  },
];

const CompanyPage: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-gradient-to-br from-emerald-50 via-white to-emerald-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-emerald-600 font-bold mb-4 uppercase tracking-wider text-sm">
                Business Achievements
              </h1>
              <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
                주요 사업실적
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                25년간 축적된 전문 기술력과 풍부한 경험으로 수행한 주요 사업
                실적을 소개합니다.
              </p>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {achievements.map((yearData, yearIndex) => (
                <div key={yearData.year} className="relative">
                  {/* Year Header */}
                  <div className="flex items-center mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center">
                        <Calendar className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-3xl md:text-4xl font-bold text-slate-900">
                          {yearData.year}
                        </h3>
                        <div className="h-1 w-24 bg-emerald-600 mt-2"></div>
                      </div>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-r from-emerald-200 to-transparent ml-8"></div>
                  </div>

                  {/* Projects List */}
                  <div className="space-y-4 ml-20">
                    {yearData.projects.map((project, projectIndex) => (
                      <div
                        key={projectIndex}
                        className="group bg-slate-50 rounded-xl p-6 hover:bg-emerald-50 transition-all duration-300 border border-slate-100 hover:border-emerald-200 hover:shadow-md"
                      >
                        <div className="flex flex-col md:flex-row md:items-start gap-4">
                          <div className="flex-shrink-0">
                            <span className="inline-block px-4 py-2 bg-emerald-600 text-white text-sm font-bold rounded-full">
                              {project.organization}
                            </span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start gap-3">
                              {project.month && (
                                <span className="text-emerald-600 font-semibold text-sm mt-1 flex-shrink-0">
                                  {project.month}월
                                </span>
                              )}
                              <p className="text-slate-800 text-base md:text-lg leading-relaxed group-hover:text-emerald-900 transition-colors">
                                {project.title}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Decorative Element */}
                  {yearIndex < achievements.length - 1 && (
                    <div className="mt-16 flex justify-center">
                      <div className="w-px h-12 bg-gradient-to-b from-emerald-200 to-transparent"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-emerald-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg
              className="w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path d="M0 0 Q 50 50 100 0" fill="white" />
            </svg>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                <div className="text-5xl font-bold text-white mb-2">
                  {achievements.reduce(
                    (sum, year) => sum + year.projects.length,
                    0
                  )}
                </div>
                <div className="text-emerald-100 text-lg">총 수행 프로젝트</div>
              </div>
              <div className="p-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                <div className="text-5xl font-bold text-white mb-2">
                  {achievements.length}
                </div>
                <div className="text-emerald-100 text-lg">활동 연도</div>
              </div>
              <div className="p-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                <div className="text-5xl font-bold text-white mb-2">25+</div>
                <div className="text-emerald-100 text-lg">전문 경력 연수</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CompanyPage;
