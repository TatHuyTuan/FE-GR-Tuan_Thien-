import React from "react";
export default function Admissions() {
  return (
    <>
      <div id="TuyenSinh" className="py-xl-5 py-5">
        <div className="container py-xl-5 py-0">
          <h2 className="TitleGroup">TUYỂN SINH</h2>
          <div className="SubTitle">
            Đại học Lạc Hồng là trường đào tạo đa ngành, đa lĩnh vực
          </div>
          <div className="row">
            <div className="col-6 col-lg-3">
              <a
                href="https://saudaihoc.lhu.edu.vn/"
                className="Lienket"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className={
                    "TSicon d-flex align-items-center justify-content-center"
                  }
                >
                  <i className="fa-solid fa-graduation-cap"></i>
                </div>
                <div className="TSnumber">04</div>
                <div className="TStitle">
                  CHƯƠNG TRÌNH ĐÀO TẠO
                  <br />
                  TIẾN SĨ
                </div>
              </a>
            </div>
            <div className="col-6 col-lg-3">
              <a
                href="https://saudaihoc.lhu.edu.vn/"
                className="Lienket"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className={
                    "TSicon d-flex align-items-center justify-content-center"
                  }
                >
                  <i className="fa-solid fa-user-graduate"></i>
                </div>
                <div className="TSnumber">09</div>
                <div className="TStitle">
                  CHƯƠNG TRÌNH ĐÀO TẠO
                  <br />
                  THẠC SĨ
                </div>
              </a>
            </div>
            <div className="col-6 col-lg-3">
              <a
                href="https://tuyensinh.lhu.edu.vn/"
                className="Lienket"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className={
                    "TSicon d-flex align-items-center justify-content-center"
                  }
                >
                  <i className="fa-solid fa-book-open-reader"></i>
                </div>
                <div className="TSnumber">37</div>
                <div className="TStitle">
                  CHƯƠNG TRÌNH ĐÀO TẠO
                  <br />
                  ĐẠI HỌC
                </div>
              </a>
            </div>
            <div className="col-6 col-lg-3">
              <a
                href="https://lienthong.lhu.edu.vn/"
                className="Lienket"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className={
                    "TSicon d-flex align-items-center justify-content-center"
                  }
                >
                  <i className="fa-sharp fa-solid fa-chalkboard-user"></i>
                </div>
                <div className="TSnumber">19</div>
                <div className="TStitle">
                  CHƯƠNG TRÌNH ĐÀO TẠO
                  <br />
                  LIÊN THÔNG
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
