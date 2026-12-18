import React from "react";
import Slider from "../Slider";
export default function Hero() {
  return (
    <>
      <h1 className="sr-only">Trường Đại học Lạc Hồng</h1>
      <div id="TimeLineImage" className="mobile-fluid container">
        <Slider id="banner">
          <p>
            <img
              alt="Lễ trao bằng tốt nghiệp 2026"
              src="media/timeline-le-trao-bang-tot-nghiep-2026.jpg"
            />
          </p>
          <p>
            <a href="https://sinhvientuonglai.lhu.edu.vn/">
              <img
                alt="Tuyển sinh đại học 2026"
                src="media/LHU_Tuyensinh_Daihoc_2026.png"
              />
            </a>
          </p>
          <p>
            <a href="https://ai.lhu.edu.vn/">
              <img alt="Trợ lý AI LHU" src="media/AI_LHU.jpg" />
            </a>
          </p>
          <p>
            <a href="https://360.lhu.edu.vn/">
              <img alt="Tham quan LHU 360°" src="media/360Banner.jpg" />
            </a>
          </p>
        </Slider>
      </div>
    </>
  );
}
