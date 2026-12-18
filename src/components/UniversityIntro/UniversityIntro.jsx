import React from "react";
export default function UniversityIntro() {
  return (
    <>
      <div id="SuMang" className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h2 className="TitleGroup">
                <i className="fa-solid fa-stop"></i>
                SỨ MẠNG
              </h2>
              <p>
                {
                  "Trường ĐH Lạc Hồng là cơ sở đào tạo, nghiên cứu khoa học ứng dụng, chuyển giao công nghệ và phục vụ cộng đồng đáp ứng nhu cầu xã hội. Trường cung cấp nguồn nhân lực, bồi dưỡng nhân tài có năng lực và phẩm chất phục vụ sự nghiệp công nghiệp hóa, hiện đại hóa đất nước trong thời kỳ hội nhập quốc tế."
                }
              </p>
            </div>
            <div className="col-md-6">
              <h2 className="TitleGroup">
                <i className="fa-solid fa-stop"></i>
                TẦM NHÌN
              </h2>
              <p>
                {
                  "Đến năm 2030, trở thành trường đại học định hướng ứng dụng hàng đầu tại Việt Nam."
                }
              </p>
              <h2 className="TitleGroup">
                <i className="fa-solid fa-stop"></i>
                TRIẾT LÝ GIÁO DỤC
              </h2>
              <p>Lãnh đạo - Nhân văn - Chính trực</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
