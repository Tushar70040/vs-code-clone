export default function Code() {
  return (
    <>
      <div className=" flex justify-center items-center mb-10 md:mb-0 ">
        <div className="   flex flex-col md:flex-row  w-full md:w-[70%] md:ml-10 md:h-110 h-150">
          <div className=" text-white  h-full ml-5 md:m-0 w-[90%] md:w-[30%]">
            <div className="text-2xl pl-2 text-gray-00 font-bold md:pl-3 md:pt-5">Code anywhere</div>
            <div className="font-semibold pl-2 md:p-3 text-gray-300 mt-3 md:h-30 overflow-hidden">
              {" "}
              Code wherever you're most productive, whether you're connected to
              the cloud, a remote repository, or in the browser with VS Code for
              the Web (vscode.dev).
            </div>

            <div className="font-semibold  text-gray-300 p-3 h-30 overflow-hidden">
              <span className="text-blue-400 underline">
                <a href="https://code.visualstudio.com/docs/sourcecontrol/overview">
                  Built-in Source Control 
                </a>
              </span >{" "}
              empowers you with Git support out-of-the-box. Many other source
              control providers are available through extensions
            </div>

            <div className=" font-semibold p-3 text-gray-300 h-30 overflow-hidden">
              <span className="text-blue-400 underline">
                {" "}
                <a href="https://code.visualstudio.com/docs/remote/codespaces">
                  GitHub Codespaces
                </a>
              </span>{" "}
              provides cloud-powered development environments for any activity -
              whether it's a long-term project, or a short-term task like
              reviewing a pull request.
            </div>
          </div>

          <div className=" flex justify-center items-center md:pl-5  md:ml-10  h-full md:w-[70%]">
            <img
              src="./code.png"
              alt="code anywhere"
            
              className="bg-cover w-90 md:w-190 bg-center transistion-all duration-300   rounded-xl shadow-2xl hover:shadow-blue-500/50"
            />
          </div>
        </div>
      </div>
    </>
  );
}
