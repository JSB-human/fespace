import React from "react";
import { ICON_MAP } from "@/constants";

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-white">
              <img src="/fes_white.png" alt="logo" width={200} height={200} />
            </div>
            <p className="text-sm leading-relaxed">
              산림환경조사 및 DB 구축, 산림공간정보 기술개발, 연구·학술조사 등의
              사업경험과 최고의 기술력을 갖춘 산림전문 법인입니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">바로가기</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href="#about"
                  className="hover:text-emerald-400 transition-colors"
                >
                  회사소개
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-emerald-400 transition-colors"
                >
                  사업안내
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="hover:text-emerald-400 transition-colors"
                >
                  홍보센터
                </a>
              </li>
              <li>
                <a
                  href="#research"
                  className="hover:text-emerald-400 transition-colors"
                >
                  알림마당
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">고객문의</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                {ICON_MAP.Phone}
                <span>031-572-0063</span>
              </li>
              <li className="flex items-start gap-3">
                {ICON_MAP.Mail}
                <span>fespace1112@naver.com</span>
              </li>
              <li className="flex items-start gap-3">
                {ICON_MAP.MapPin}
                <span>경기도 남양주시 순화궁로 272, 717</span>
              </li>
            </ul>
          </div>

          {/* Business Info */}
          <div>
            <h4 className="text-white font-bold mb-6">기업정보</h4>
            <div className="text-sm space-y-2">
              <p>상호명: (주)미래생태공간(주)</p>
              <p>대표: 김용민</p>
              <p>사업자등록번호: 513-88-01968</p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-500">
            &copy; 2021 Future Ecology Space. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-white">
              개인정보처리방침
            </a>
            <a href="#" className="hover:text-white">
              이용약관
            </a>
            <a href="#" className="hover:text-white">
              이메일무단수집거부
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
