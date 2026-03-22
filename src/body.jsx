import Imagedata from "./icon";
import Feature from "./features";
import Code from "./code";
export default function Body() {
  return (
    
    <>
    

      <div className="w-screen border bg-gray-950 bg-[linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,1),rgba(0,0,0,1)),url('./pic.jpg')] bg-cover bg-center flex flex-col items-center  justify-start">
        <section>
          <div className=" w-80 md:w-160  text-center  text-white h-25 md:h-60  mt-25 mb-5 md:mt-20 font-bold text-4xl md:text-7xl  md:leading-25">
            The Open Source AI Code Editior
          </div>
        </section>

        <section>
          <div className=" w-90 md:w-100 border rounded-3xl flex flex-col items-center bg-gray-800 h-45">
            <button
              onClick={() =>
              (window.location.href =
                "https://code.visualstudio.com/thank-you?dv=win64user")
              }
              className="bg-white w-70 md:w-89 h-13 flex items-center justify-center  font-semibold  text-mmd:text-lg  mt-5 rounded-2xl transition-all shadow-2xl hover:shadow-blue-300 duration-200   hover:outline-3  hover:ring-2"
            >
              <img src="./windows.svg" className=" mr-2" width={35} alt="" />
              <span>Download for windows</span>
            </button>

            <div className="mt-4 md:text-2xl ">
              <a
                href="#"
                className="font-semibold text-sm underline text-white"
              >
                web,
              </a>
              <a
                href="#"
                className="font-semibold text-sm underline text-white"
              >
                insiders edition
              </a>{" "}
              <span className="font-semibold text-sm text-white">or </span>
              <a
                href="#"
                className="font-semibold text-sm underline text-white"
              >
                other platform
              </a>
              <br />
            </div>

            <div className="text-xs font-semibold mt-2 md:block md:flex-row md:w[90%] text-white">
              by using VS code,agree to its
              
            <div className=" flex   items-center justify-center">
                <span className=" pr-1 underline">
                <a href="#">license</a>
              </span>{" "}
              and{" "}
              <span className=" pl-1 underline">
                <a href="">privacy statement</a>
              </span>
            </div>
            </div>
          </div>
        </section>

        <section className="  w-full mt-8 flex justify-center ">
          <div className="  rounded-2xl flex justify-center w-[90%] md:w-[80%] ">
            <img src="./screen.png" className="rounded-5xl w-[99%] md:w-[85%]" alt="" />
          </div>
        </section>

        

        <section className=" h-55 md:h-40  w-[90%] md:w-[70%] rounded-xl bg-[url('./gradient.jpg')] bg-cover bg-center  mt-10 md:mt-20 flex  flex-col md:flex-row">
          <div className=" w-55 md:w-150 flex  pl-5 md:pl-10 pt-5 md:pt-10 text-white font-semibold  text-2xl md:text-3xl ">
            Use AI Feature in VS code for free
          </div>


          <div className="flex flex-col justify-center items-start pt-3 pl-5 md:p-0 text-s w-[89%] md:w-auto md:text-lg font-semibold text-white ">
            No trail no credit card required. Join your Github account
            <button className=" w-17 md:w-25  h-8 rounded bg-gray-800/50 mt-3 outline outline-white hover:bg-gray-400 transition-all duration-300 hover:text-black">
              Try free
            </button>
          </div>
        </section>


        <section className=" flex md:flex-row flex-col  w-[90%] md:w-[70%] h-90 md:ml-5 mt-10 md:mt-20">
          <div className="  w-[98%] md:w-[40%] h-90 text-white flex  flex-col justify-center items-start">
            <span className=" text-2xl md:text-4xl font-semibold">
              {" "}
              Code with extensions
            </span>
            <br />
            <div className=" text-s md:text-lg text-gray-400 font-semibold md:w-100">
              Customize VS Code with AI-powered functionality from extensions
              and Model Context Protocol servers to use in Chat. Or, build your
              own extension to power your team's unique scenarios.
            </div>
          </div>

          <div className=" w-full md:w-[60%]  pt-3 md:p-3 grid grid-cols-3 grid-rows-3 gap-2.5 ">
            {Imagedata.map((image) => (
              <div
                key={image.id}
                className=" w-[99%] md:w-[90%]  outline h-25 border bg-gray-900/60 flex justify-evenly items-center rounded-xl transistion-all duration-300 hover:outline-2 hover:outline-white hover:scale-110 "
              >
                <img
                  src={image.img}
                  width={50}
                  alt={image.title}
                  className="rounded-2xl"
                />
                <div className="text-white hidden md:block font-semibold ">{image.title}</div>
              </div>
            ))}
          </div>
        </section>
              


        <section className="flex  md:w-[70%]  h-430 md:h-160  mt-40 md:mt-5 flex-col p-5 md:items-center ">
          <div className="text-white font-bold mb-5 pl-2 md:p-0 text-2xl md:text-3xl ">
            Code with rich features
          </div>
          <div className="w-full  flex flex-col  md:h-[90%]  md:grid md:grid-cols-4 md:grid-rows-2 md:gap-3 md:mt-5">
            {Feature.map((items) => (
              <div
                className="border  transistion-all duration-500 hover:scale-101 md:hover:scale-105 hover:border-blue-500 w-full mb-4 h-[90%] bg-gray-600/40 rounded-xl pl-8 pr-3 pt-5 p-5"
                key={items.id}
              >
                <div className="w-10  md:w-13 h-11 md:h-13 flex  justify-center items-center bg-gray-700 rounded-xl">
                  <img
                    src={items.img}
                    width={23}
                    alt={items.title}
                    className="rounded "
                  />
                </div>
                <div className="text-white text-lg  md:text-2xl  mt-2 md:mt-3 text-wrap">
                  {items.title}
                </div>
                <div className="text-blue-200   md:text-s  mt-2 md:mt-3 w-[95%] md:w-[99%] h-[35%] overflow-hidden">
                  {items.d}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
