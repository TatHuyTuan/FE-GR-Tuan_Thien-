import React from "react";
export default function Header() {
  const [search, setSearch] = React.useState(false);
  const [open, setOpen] = React.useState(false),
    [small, setSmall] = React.useState(false);
  React.useEffect(() => {
    const scroll = () => setSmall(window.scrollY > 110);
    const close = (e) => {
      if (e.key === "Escape" || (e.type === "click" && !e.target.closest(".SearchMenu"))) setSearch(false);
      if (
        e.key === "Escape" ||
        (e.type === "click" && !e.target.closest("#rowMenuBot"))
      )
        setOpen(false);
    };
    scroll();
    window.addEventListener("scroll", scroll);
    document.addEventListener("keydown", close);
    document.addEventListener("click", close);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("keydown", close);
      document.removeEventListener("click", close);
    };
  }, []);
  return (
    <>
      <div id="rowHeader">
        <div id="contentHeader" className="container">
          <nav id="rowMenuTop" className="navbar navbar-expand-lg navbar-dark">
            <div style={{ width: "100%" }}>
              <div
                className="collapse navbar-collapse flex-grow-0"
                id="audiences"
              >
                <div
                  className=""
                  style={{ fontSize: "0.9em", marginBottom: "6px" }}
                >
                  Thông tin cho:
                </div>
                <ul className="navbar-nav navbar-right">
                  <li>
                    <a href="https://sinhvientuonglai.lhu.edu.vn">
                      Sinh viên tương lai
                    </a>
                  </li>
                  <li>
                    <a href="https://sinhviendanghoc.lhu.edu.vn">
                      Sinh viên đang học
                    </a>
                  </li>
                  <li>
                    <a href="https://phuhuynh.lhu.edu.vn">Phụ huynh</a>
                  </li>
                  <li>
                    <a
                      href="https://me.lhu.edu.vn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {"Cán bộ & Giảng viên"}
                    </a>
                  </li>
                  <li>
                    <a href="https://cuusv.lhu.edu.vn">Cựu sinh viên</a>
                  </li>
                </ul>
                <div className="headToolBar">
                  <div className="SearchMenu">
                    <a className="icon langEN" href="https://en.lhu.edu.vn/">
                      English
                    </a>
                    |
                    <a
                      href="https://me.lhu.edu.vn/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Trang cá nhân
                    </a>
                    |
                    <button
                      className="searchToggle"
                      aria-expanded={search}
                      aria-label="Tìm kiếm"
                      onClick={() => setSearch(!search)}
                    >
                      <i className="fa fa-search" />
                    </button>
                    {search && (
                      <form
                        className="desktopSearch"
                        action="https://lhu.edu.vn/search/"
                        onKeyDown={(e) => {
                          if (e.key === "Escape") setSearch(false);
                        }}
                      >
                        <input
                          autoFocus
                          name="q"
                          required
                          aria-label="Từ khóa"
                          placeholder="Tìm kiếm tại LHU"
                        />
                        <button>Tìm</button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
      <div id="rowHeaderSub" className={small ? "compact" : ""}>
        <div className="container">
          <nav id="rowMenuBot" className="navbar navbar-expand-lg navbar-dark">
            <a className="subHeader-logo" href="https://lhu.edu.vn">
              <img
                src="media/Logo_LHU_Vi_ASU.png"
                className="subimg-logo"
                alt="Đại học Lạc Hồng"
              />
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-toggle="collapse"
              data-target="#navbarCollapse"
              aria-controls="navbarCollapse"
              aria-label="Mở hoặc đóng menu"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              id="navbarCollapse"
              className={"collapse navbar-collapse" + (open ? " show" : "")}
            >
              <div className="header-logo">
                <a href="https://lhu.edu.vn" className="no-hover">
                  <img
                    src="media/Logo_yellow.png"
                    className="img-logo"
                    alt="Đại học Lạc Hồng"
                  />
                </a>
              </div>
              <div className="">
                <a href="https://lhu.edu.vn" className="no-hover">
                  <img
                    src="media/Text_logo_ASU.png"
                    className="text-logo"
                    alt="Đại học Lạc Hồng"
                    style={{ height: "60px", marginBottom: "10px" }}
                  />
                </a>
                <ul className="navbar-nav navbar-left">
                  <li>
                    <a href="https://lhu.edu.vn/40/Gioi-thieu.html">
                      Giới thiệu
                    </a>
                  </li>
                  <li>
                    <a href="https://asu.lhu.edu.vn">Powered by ASU</a>
                  </li>
                  <li>
                    <a
                      href="https://lhu.edu.vn/24/Chuong-trinh-dao-tao.html"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Chương trình đào tạo
                    </a>
                  </li>
                  <li>
                    <a href="https://tuyensinh.lhu.edu.vn">Tuyển sinh</a>
                  </li>
                  <li>
                    <a href="https://lhu.edu.vn/51/Nghien-cuu.html">
                      Nghiên cứu
                    </a>
                  </li>
                  <li>
                    <a href="https://lhu.edu.vn/103/Lien-he.html">Liên hệ</a>
                  </li>
                </ul>
              </div>
              <div id="SearchBox">
                <form className="Search" action="https://lhu.edu.vn/search/">
                  <div className="SearchTextBox">
                    <input
                      name="q"
                      required
                      placeholder="Tìm kiếm"
                      aria-label="Tìm kiếm"
                    />
                    <button className="SearchImg" aria-label="Tìm">
                      <i className="fa fa-search" />
                    </button>
                  </div>
                </form>
              </div>
              <div className="rowMenuBot">
                <div className="SearchMenu">
                  <a href="https://me.lhu.edu.vn/">Trang cá nhân</a>|
                  <a className="icon langEN" href="https://en.lhu.edu.vn/">
                    English
                  </a>
                </div>
                <div
                  className=""
                  style={{
                    fontSize: "0.9em",
                    marginBottom: "6px",
                    textAlign: "center",
                    color: "#284f9e",
                    fontWeight: "400",
                  }}
                >
                  Thông tin cho:
                </div>
                <ul className="navbar-nav navbar-right">
                  <li>
                    <a href="https://sinhvientuonglai.lhu.edu.vn">
                      Sinh viên tương lai
                    </a>
                  </li>
                  <li>
                    <a href="https://sinhviendanghoc.lhu.edu.vn">
                      Sinh viên đang học
                    </a>
                  </li>
                  <li>
                    <a href="https://phuhuynh.lhu.edu.vn">Phụ huynh</a>
                  </li>
                  <li>
                    <a
                      href="https://me.lhu.edu.vn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {"Cán bộ & Giảng viên"}
                    </a>
                  </li>
                  <li>
                    <a href="https://cuusv.lhu.edu.vn">Cựu sinh viên</a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
