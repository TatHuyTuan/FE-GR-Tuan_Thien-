import React from "react";
export default function Events() {
  return (
    <>
      <div id="Sukien" className="py-xl-5 py-5" style={{}}>
        <div className="container py-xl-5 py-0">
          <h2 className="TitleGroup">SỰ KIỆN</h2>
          <div className="SubTitle">
            Những sự kiện sắp diễn ra của Trường Đại học Lạc Hồng.
          </div>
          <div className="row flex-center">
            <div className="col-md-6 col-lg-4 mb-4">
              <ul className="EventList">
                <li>
                  <div className="EDay">
                    <i>18</i>
                    <u>T 12</u>
                  </div>
                  <ul className="EDayGroup">
                    <li>
                      <div className="NImg">
                        <a
                          href={
                            "https://lhu.edu.vn/105/54849/Webinar-Biet-phai-lam-sao-van-tri-hoan-Tim-lai-dong-luc-khi-qua-tai.html"
                          }
                          aria-label={
                            'Webinar "Biết phải làm, sao vẫn trì hoãn? – Tìm lại động lực khi quá tải"'
                          }
                          style={{ backgroundImage: "url('media/poster.jpg')" }}
                        ></a>
                      </div>
                      <div className="ETitle">
                        <a
                          href={
                            "https://lhu.edu.vn/105/54849/Webinar-Biet-phai-lam-sao-van-tri-hoan-Tim-lai-dong-luc-khi-qua-tai.html"
                          }
                        >
                          {
                            'Webinar "Biết phải làm, sao vẫn trì hoãn? – Tìm lại động lực khi quá tải"'
                          }
                        </a>
                      </div>
                      <div className="ETime">18:00</div>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <ul className="EventList">
                <li>
                  <div className="EDay">
                    <i>19</i>
                    <u>T 12</u>
                  </div>
                  <ul className="EDayGroup">
                    <li>
                      <div className="NImg">
                        <a
                          href={
                            "https://lhu.edu.vn/105/54421/Trien-lam-va-le-trao-giai-Cuoc-thi-The-Lens-Story-2026.html"
                          }
                          aria-label={
                            'Triển lãm và lễ trao giải Cuộc thi "The Lens Story 2026"'
                          }
                          style={{
                            backgroundImage:
                              "url('media/936121871_2271701627118124_1178218611671687992_n.jpeg')",
                          }}
                        ></a>
                      </div>
                      <div className="ETitle">
                        <a
                          href={
                            "https://lhu.edu.vn/105/54421/Trien-lam-va-le-trao-giai-Cuoc-thi-The-Lens-Story-2026.html"
                          }
                        >
                          {
                            'Triển lãm và lễ trao giải Cuộc thi "The Lens Story 2026"'
                          }
                        </a>
                      </div>
                      <div className="ETime">9:00</div>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
            <div className="d-md-none d-lg-block col-lg-4 mb-4">
              <ul className="EventList">
                <li>
                  <div className="EDay">
                    <i>21</i>
                    <u>T 12</u>
                  </div>
                  <ul className="EDayGroup">
                    <li>
                      <div className="NImg">
                        <a
                          href={
                            "https://lhu.edu.vn/105/54971/Le-tong-ket-va-trao-khen-thuong-nam-hoc-2025-2026-Khoa-Duoc.html"
                          }
                          aria-label={
                            "Lễ tổng kết và trao khen thưởng năm học 2025 – 2026 Khoa Dược"
                          }
                          style={{
                            backgroundImage:
                              "url('media/933915816_939496039157084_6012823443553094028_n.jpeg')",
                          }}
                        ></a>
                      </div>
                      <div className="ETitle">
                        <a
                          href={
                            "https://lhu.edu.vn/105/54971/Le-tong-ket-va-trao-khen-thuong-nam-hoc-2025-2026-Khoa-Duoc.html"
                          }
                        >
                          {
                            "Lễ tổng kết và trao khen thưởng năm học 2025 – 2026 Khoa Dược"
                          }
                        </a>
                      </div>
                      <div className="ETime">8:00</div>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
          <div className="w-100 pt-4" style={{ textAlign: "center" }}>
            <div className="Nut">
              <a
                href="https://lhu.edu.vn/105"
                target="_blank"
                rel="noopener noreferrer"
              >
                Sự kiện tiếp theo
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
