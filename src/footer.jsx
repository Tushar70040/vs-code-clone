import Icon from "./footericon";
export default function Footer() {
  return (
    <>
      <div className=" md:w-full md:mt-20 mb-10  flex  justify-center  ">
        <div className=" flex flex-col  md:flex-row w-[90%] md:w-[68%] h-30">
          <div className="w-full  p-3 h-full">
            <div className=" md:w-auto flex flex-row h-10 items-center ">

             <div className=" w-[90%] md:w-auto flex flex-row h-10 items-center">
              {Icon.map((item) => (
                <div className="w-15 flex justify-start items-center">
                  <a href={item.src}>
                    <img src={item.img} alt="" key={item.id} width={30} />
                  </a>
                </div>
              ))}
              </div>

              <div className="  p-3">
                <div className="flex justify-end">
                  <a href="https://www.microsoft.com/en-in">
                    <img
                      src="micro.svg"
                    
                      alt="microsoft website"
                      className="md:w-6 "
                    />
                  </a>
                </div>
              </div>
            </div>

            <div className=" h-15 text-white  text-xs md:text-sm font-semibold flex items-center  md:w-auto  w-full justify-start">
              <span className="mr-3">
                <a href="https://login.microsoftonline.com/common/oauth2/authorize?client_id=9ed4cd8c-9a98-405f-966b-38ab1b0c24a3&redirect_uri=https%3A%2F%2Fsupport.serviceshub.microsoft.com%2F&resource=9ed4cd8c-9a98-405f-966b-38ab1b0c24a3&response_type=code%20id_token&scope=openid%20profile&state=OpenIdConnect.AuthenticationProperties%3Dpa89Bbu42XAjXjrAf1h4LooK5Ns7P-vx2wzBxtL_ua_lTJaXF0obTwsg-a9o4i5XphO40NAX2xDume9fAkJsEFQOQUgTQWpFl03rCdEc9Mwpt0KT_s1AWWDqAujNbGlBYo31whPANBiATdkhYujzarjGit5UwRG2-WHaEBVqH2khCftav4uoHuxEi0FpKJc-OjIKZzZn5f-dHdcLjHpvqHtICjuH_Xm5DfQgL--tS9tN8bWCMjuA0DsJOsPDpt9rnxiXpTIffM4HEYXjHNN6Aw&response_mode=form_post&nonce=639093263497062748.ZGFmMzk5NjktMzM2NC00ZGQzLTk3YmEtOTgyMDhkZDMyYmZjMjRlYmM2YmYtNWIyZS00N2VjLWE5NmUtYWVmYmM0N2ZjNjNh&instance_aware=true&x-client-SKU=ID_NET472&x-client-ver=8.12.1.0&sso_reload=true">
                  Support
                </a>
              </span>
              <span className="mr-3">
                <a href="https://www.microsoft.com/en-us/privacy/privacystatement">
                  Privacy
                </a>
              </span>
              <span className="mr-3">
                <a href="https://www.microsoft.com/en-us/legal/terms-of-use">
                  Terms of uses
                </a>
              </span>
              <span className="mr-3">
                <a href="https://code.visualstudio.com/License">License</a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
