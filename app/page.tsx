import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Services from "./Service";
import Projects from "./Projects";
import Footer from "./Footer";

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />

      <main>
        <Hero />

        {/* About Summary Section */}
        <section
          id="about"
          className="py-24 bg-white relative overflow-hidden "
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=1000"
                    alt="Nature"
                    className="rounded-3xl shadow-2xl z-10 relative"
                  />
                  <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-emerald-100 rounded-full -z-0 opacity-50 blur-3xl"></div>
                </div>
              </div>
              <div className="lg:w-1/2">
                <h2 className="text-emerald-600 font-bold mb-4 uppercase tracking-wider">
                  Future Ecology Space
                </h2>
                <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                  미래 세대를 위한 <br />
                  <span className="text-emerald-600 underline decoration-emerald-200 underline-offset-8">
                    스마트 산림 기술
                  </span>
                  의 리더
                </h3>
                <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                  산림환경조사 및 DB 구축, 산림공간정보 기술개발, 연구·학술조사
                  등의 사업경험과 최고의 기술력을 갖춘 산림전문 법인입니다.
                  <br />
                  <br />
                  <b>
                    25년간 각종 산림조사 및 최고 수준의 연구 기술력을 갖춘 전문
                    임직원들이 여러분과 함께합니다.
                  </b>
                  <br />
                  <br />
                  <b>
                    창의와 도전, 늘 새롭고 다양한 정보, 뛰어난 기술력으로
                    대한민국 임업을 선도하겠습니다.
                  </b>
                </p>
                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="text-3xl font-bold text-emerald-600 mb-1">
                      500+
                    </div>
                    <div className="text-sm text-slate-500">완료 프로젝트</div>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="text-3xl font-bold text-emerald-600 mb-1">
                      30+
                    </div>
                    <div className="text-sm text-slate-500">
                      전문 기술 보유 인력
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <Projects />

        {/* Call to Action Section */}
        <section className="py-20 bg-emerald-900 relative">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg
              className="w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path d="M0 100 Q 50 0 100 100" fill="white" />
            </svg>
          </div>
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              산림 기술 개발, 전문가와 함께 하세요
            </h2>
            <p className="text-emerald-100 text-lg mb-10">
              조사 설계부터 DB 구축, 최종 보고서까지 통합 솔루션을 제공합니다.
            </p>
            <a
              href="#contact"
              className="inline-block px-10 py-4 bg-white text-emerald-900 font-bold rounded-full hover:bg-emerald-50 transition-all shadow-xl hover:shadow-2xl"
            >
              지금 바로 상담받기
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
