import Image from "next/image";
import NavbarView from "./components/NavbarView";
import SplineProfile from "./components/SplineProfile";
export default function Home() {
  return (
    <>
      <NavbarView />
      <main className="main-content">
        <div className="content">
          <div className="left-main">
            {/* <Image src="/profile.svg" alt="Profile" width={300} height={300} /> */}
            <SplineProfile />
          </div>
          <div className="right-main">
            <h3>
              Hello! I Am <span className="text-[#B467FF]">Doni Wahyudi</span>
            </h3>
            <h3 className="title">A Full-Stack Developer</h3>
            <h1>
              Crafting clean code from front <br></br>
              <span className="highlighted-text">
                to back
                <Image src="/oval.svg" alt="Profile" className="bentuk_oval" width={400} height={400} />
              </span>
            </h1>
            <div className="button-group">
              <button className="btn-hire-me">
                Resume <i className="bi bi-download"></i>
              </button>
              <button className="btn-cv">
                CV <i className="bi bi-download"></i>
              </button>
            </div>
          </div>
        </div>
        <p className="deskription">
          Currently, I am a computer engineering student at{"  "}
          <span className="text-[#00FFB9]">
            <i className="bi bi-building"></i> Jember State Polytechnic
          </span>
          ,
        </p>
        <p className="description2">
          A self-taught Full-Stack Programmer with over 2+ years of experience in the industry, <br></br>I create meaningful and enjoyable digital products that balance user needs and business goals.
        </p>
      </main>
      <div className="about-me">
        <h1 className="text-amber-50">Work Experience</h1>
        <div className="content-experience">
          <div className="left-experience"></div>
          <div className="right-experience"></div>
        </div>
      </div>
    </>
  );
}
