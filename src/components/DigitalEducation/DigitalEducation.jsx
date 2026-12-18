import React from "react";
export default function DigitalEducation() {
  return (
    <>
      <div id="giaoduc" className="pb-xl-5 pb-5 pt-5">
        <div className="container pb-xl-5 py-0">
          <h2 className="TitleGroup">GIÁO DỤC 4.0</h2>
          <div className="SubTitle">
            Những tiện ích được phát triển dành riêng cho sinh viên trường.
          </div>
          <ul className="row">
            <li className="col-6 col-lg-3">
              <a
                href="https://me.lhu.edu.vn/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className={
                    "Item d-flex align-items-center justify-content-center"
                  }
                >
                  <div className="CIco">
                    <img src="media/ME-02.png" className="img-fluid" alt="" />
                  </div>
                </div>
                <div className="ItemTitle">ME</div>
              </a>
              <div className="ItemDes">
                {"Hệ thống chia sẻ thông tin, nhận thông tin & thảo luận nhóm"}
              </div>
            </li>
            <li className="col-6 col-lg-3">
              <a
                href="https://learn.lhu.edu.vn/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className={
                    "Item d-flex align-items-center justify-content-center"
                  }
                >
                  <div className="CIco fa fa-laptop fa-3x"></div>
                </div>
                <div className="ItemTitle">e-Learning</div>
              </a>
              <div className="ItemDes">Hệ thống học trực tuyến</div>
            </li>
            <li className="col-6 col-lg-3">
              <a
                href="https://tainguyen.lhu.edu.vn/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className={
                    "Item d-flex align-items-center justify-content-center"
                  }
                >
                  <div className="CIco fa fa-book fa-3x"></div>
                </div>
                <div className="ItemTitle">Tra cứu tài liệu</div>
              </a>
              <div className="ItemDes">
                {
                  "Kho tài liệu, giáo trình phục vụ công tác học tập, nghiên cứu"
                }
              </div>
            </li>
            <li className="col-6 col-lg-3">
              <a
                href="https://dip.lhu.edu.vn/tim-bang-public"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className={
                    "Item d-flex align-items-center justify-content-center"
                  }
                >
                  <div className="CIco fa fa-graduation-cap fa-3x"></div>
                </div>
                <div className="ItemTitle">Tra cứu bằng tốt nghiệp</div>
              </a>
              <div className="ItemDes">
                {
                  "Tra cứu thông tin bằng tốt nghiệp thông qua số hiệu bằng hoặc mã sinh viên"
                }
              </div>
            </li>
          </ul>
          <div className="w-100 pt-4" style={{ textAlign: "center" }}>
            <div className="Nut">
              <a
                href="https://sinhviendanghoc.lhu.edu.vn/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Những tiện ích khác
              </a>
            </div>
          </div>
        </div>
      </div>
      <div id="img-bottom" className="pt-5 pb-5">
        <a
          href="https://360.lhu.edu.vn/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="media/Banner360.webp"
            alt="Banner 360"
            className="img-fluid"
          />
        </a>
      </div>
    </>
  );
}
