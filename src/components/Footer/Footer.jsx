import React from "react";
export default function Footer() {
  return (
    <>
      <div id="rowBottom">
        <div className="container">
          <div className="row">
            <div className="col-lg-2 KetNoi text-uppercase">Kết nối</div>
            <div className="col-lg-10 social">
              <ul className="">
                <li>
                  <a
                    href="https://www.facebook.com/lhuniversity"
                    className="no-hover"
                  >
                    <i
                      className="fa-brands fa-square-facebook fa-2x"
                      aria-hidden="true"
                    ></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@lhuniversity"
                    className="no-hover"
                  >
                    <i
                      className="fa-brands fa-youtube fa-2x"
                      aria-hidden="true"
                    ></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.tiktok.com/@lhu.edu.vn"
                    className="no-hover"
                  >
                    <i
                      className="fa-brands fa-tiktok fa-2x"
                      aria-hidden="true"
                    ></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <ul className="CatMenu row">
            <li className="col-md col-sm-6">
              <ul className="CSub">
                <li>
                  <a href="https://saudaihoc.lhu.edu.vn">Khoa Sau đại học</a>
                </li>
                <li>
                  <a href="https://duoc.lhu.edu.vn">Khoa Dược</a>
                </li>
                <li>
                  <a href="https://cs.lhu.edu.vn">Khoa Công nghệ Thông tin</a>
                </li>
                <li>
                  <a href="https://codien.lhu.edu.vn">Khoa Cơ điện - Điện tử</a>
                </li>
                <li>
                  <a href="https://kc.lhu.edu.vn">Khoa Kỹ thuật Công trình</a>
                </li>
                <li>
                  <a href="https://cee.lhu.edu.vn">
                    Khoa Khoa học và Công nghệ thực phẩm
                  </a>
                </li>
              </ul>
            </li>
            <li className="col-md col-sm-6">
              <ul className="CSub">
                <li>
                  <a href="https://qt.lhu.edu.vn">
                    Khoa Quản trị - Kinh tế Quốc tế
                  </a>
                </li>
                <li>
                  <a href="https://tckt.lhu.edu.vn">Khoa Tài chính Kế toán</a>
                </li>
                <li>
                  <a href="https://ed.lhu.edu.vn">Khoa Ngôn ngữ Anh</a>
                </li>
                <li>
                  <a href="https://dp.lhu.edu.vn">Khoa Đông phương học</a>
                </li>
              </ul>
            </li>
            <li className="col-md col-sm-6">
              <ul className="CSub">
                <li>
                  <a href="https://dangbo.lhu.edu.vn">Đảng bộ</a>
                </li>
                <li>
                  <a href="https://doanhoi.lhu.edu.vn">Đoàn TN - Hội SV</a>
                </li>
                <li>
                  <a href="https://congdoan.lhu.edu.vn">Công đoàn cơ sở</a>
                </li>
                <li>
                  <a href="https://dambaochatluong.lhu.edu.vn">
                    Đảm bảo chất lượng
                  </a>
                </li>
                <li>
                  <a href="https://hoptac.lhu.edu.vn">Hợp tác đối ngoại</a>
                </li>
                <li>
                  <a href="https://hdgscs.lhu.edu.vn">Hội đồng giáo sư cơ sở</a>
                </li>
                <li>
                  <a href="https://lhu.edu.vn/457/Di-san-Dong-Nai.html">
                    Di sản Đồng Nai
                  </a>
                </li>
              </ul>
            </li>
            <li className="col-md col-sm-6">
              <ul className="CSub">
                <li>
                  <a href="https://tainguyen.lhu.edu.vn">Tài nguyên học tập</a>
                </li>
                <li>
                  <a href="https://netdepsinhvien2026.lhu.edu.vn">
                    Nét đẹp sinh viên 2026
                  </a>
                </li>
                <li>
                  <a href="https://qsrm.lhu.edu.vn/">
                    Hội thảo phương pháp xếp hạng đại học QS
                  </a>
                </li>
                <li>
                  <a href="https://lhu.edu.vn/319/Tuyen-dung.html">
                    Tuyển dụng
                  </a>
                </li>
                <li>
                  <a href="https://25nam.lhu.edu.vn">Kỷ yếu 25 năm thành lập</a>
                </li>
                <li>
                  <a href="https://khoinghiep.lhu.edu.vn">Khởi nghiệp</a>
                </li>
                <li>
                  <a href="https://lhu.edu.vn/953/Thanh-tra-giao-duc.html">
                    Thanh tra giáo dục
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
      <div id="rowFooter">
        <div id="contentFooter" className="container">
          <div className="row">
            <div className="col-lg-2" style={{ margin: "auto" }}>
              <a href="https://lhu.edu.vn" className="no-hover">
                <img
                  src="media/Logo_white_Vi.png"
                  className="footer-logo"
                  alt="Đại học Lạc Hồng"
                />
              </a>
            </div>
            <div className="col-lg-7">
              <div
                className="footerCopyright col-md"
                style={{ paddingTop: "20px", color: "#fff" }}
              >
                <ul className="list-unstyled">
                  <li>
                    {
                      " Địa chỉ: Số 10 Huỳnh Văn Nghệ, phường Trấn Biên, thành phố Đồng Nai "
                    }
                  </li>
                  <li>
                    Điện thoại:
                    <a
                      href="tel:02513 952 778"
                      style={{ color: "#fff", fontWeight: "300" }}
                    >
                      0251 3952 778
                    </a>
                  </li>
                  <li>
                    Email:
                    <a
                      href="mailto:lachong@lhu.edu.vn"
                      style={{ color: "#fff", fontWeight: "300" }}
                    >
                      lachong@lhu.edu.vn
                    </a>
                  </li>
                  <li>© 2026 Đại học Lạc Hồng</li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="footerInfo col-md" style={{ paddingTop: "20px" }}>
                <i className="fa fa-folder-open"></i>
                343,674,057
                <i className="fa fa-chart-column"></i>
                185/15,809
                <br />
                <div
                  className={
                    "d-flex flex-column align-items-center justify-content-center"
                  }
                  style={{ gap: "15px" }}
                >
                  <img
                    src="media/Me_80.png"
                    className=""
                    alt="download app ME"
                    style={{
                      marginTop: "25px",
                      height: "60px",
                      width: "60px",
                      borderRadius: "10px",
                    }}
                  />
                  <div className="overflow-hidden">
                    <a
                      href={
                        "https://apps.apple.com/us/app/me-app/id1278107318?l=vi"
                      }
                    >
                      <img
                        src="media/store.svg"
                        className=""
                        alt="download app ME"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
