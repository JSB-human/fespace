import React from "react";
import { ArrowRight } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[url('/forest01.jpg')] bg-cover bg-center bg-black/50 bg-blend-darken">
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          <span className="text-emerald-400">F</span>uture{" "}
          <span className="text-emerald-400">E</span>cology{" "}
          <span className="text-emerald-400">S</span>pace{" "}
        </h1>
        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light">
          창의와 도전, 늘 새롭고 다양한 정보, 뛰어난 기술력으로
          <br className="hidden md:block" />
          대한민국 임업을 선도하겠습니다.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#services"
            className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2 group"
          >
            사업 분야 확인하기
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-semibold rounded-lg transition-all"
          >
            전문 상담 신청
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
