import { useState } from "react";

export default function Header() {
  const [open, setopen] = useState(false);

  return (
    <header className="flex items-center px-5 md:justify-evenly fixed top-0  z-5 left-0 right-0 pt-2 pb-2 bg-black/90 text-white h-20">
      <section className="flex items-center w-60">
        <img
          src="./vscode.png"
          alt="vsCode logo"
          className="md:px-2 w-6 md:w-12"
        />
        <div className="text-white text-m md:text-lg m-2 md:m-0 font-bold text-center">
          Visual Studio Code
        </div>
      </section>

      <section
        className={`${open ? "hidden" : "block"} transform translate-transform duration-300 absolute md:static flex w-full md:w-auto h-80 md:block md:h-auto  md:top-0 top-20  left-0`}
      >
        <ul className="flex items-start md:items-center md:justify-center  bg-black/90 m w-full md:pl-0 flex-col md:flex-row font-bold gap-4 pl-4">
          <li>
            <a
              href="https://code.visualstudio.com/docs"
              className="cursor-pointer font-semiblod hover:underline"
            >
              Docs
            </a>
          </li>
          <li>
            <a
              href="https://code.visualstudio.com/updates/v1_111"
              className="cursor-pointer font-semibold hover:underline"
            >
              Updates
            </a>
          </li>
          <li>
            <a
              href="https://code.visualstudio.com/blogs/2026/03/13/how-VS-Code-Builds-with-AI"
              className="cursor-pointer font-semibold hover:underline"
            >
              Blog
            </a>
          </li>
          <li>
            <a
              href="https://code.visualstudio.com/api"
              className="cursor-pointer font-semibold hover:underline"
            >
              {" "}
              API
            </a>
          </li>
          <li>
            <a
              href="https://marketplace.visualstudio.com/VSCode"
              className="cursor-pointer font-semiblod hover:underline"
            >
              Extensions
            </a>
          </li>
          <li>
            <a
              href="https://github.com/mcp?utm_source=vscode-website&utm_campaign=mcp-registry-server-launch-2025"
              className="cursor-pointer font-semiblod hover:underline"
            >
              MCP
            </a>
          </li>
          <li>
            <a
              href="https://code.visualstudio.com/docs/supporting/faq"
              className="cursor-pointer font-semiblod hover:underline"
            >
              FAQ
            </a>
          </li>
          <li>
            <a
              href="https://luma.com/vscodecommunity?period=past"
              className="cursor-pointer font-semiblod hover:underline"
            >
              Events
            </a>
          </li>
        </ul>
      </section>

      <section className="flex justify-center items-center">
        <div className="md:border ml-10 md:ml-0 md:border-gray-400   hover:bg-gray-800/50 transition-all duration-200 flex  md:px-1  pl-2 items-center justify-center  md:w-55  h-10 rounded">
          <img src="./search.svg " className="w-8 md:w-6" />
          <span className="ml-3 hidden md:block mr-6">Search</span>
          <span className="md:border md:block hidden border-gray-400 px-2 text-sm text-gray-400 hover:bg-gray-950 rounded">
            Ctrl+shift+p
          </span>
        </div>

        <div className="  w-10 md:w-30   h-8 flex justify-center md:justify-evenly ml-4 md:ml-7 items-center ">
          <img src="./bright.svg" height={5} width={25} className="w-" />
          <button
            onClick={() =>
              (window.location.href = "https://code.visualstudio.com/Download")
            }
            className={`${open ? "hidden" : "block"}  bg-blue-500 underline text-white-100 absolute md:static top-87 md:block  font-semibold px-4 transition-all duration-200 hover:bg-blue-400 h-9 rounded hover:text-black ml-5`}
          >
            Download
          </button>
        </div>
      </section>

      <button
        onClick={() => setopen(!open)}
        className=" w-10 ml-4  flex justify-center md:hidden  h-8 rounded"
      >
        <img
          src={`${open ? "./menu.svg" : "./cancel.svg"} `}
          alt=""
          className="transition-all duration-300"
        />
      </button>
    </header>
  );
}
