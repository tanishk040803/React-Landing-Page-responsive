import { Container } from "../shared/container";
import logo from "../../assets/image.svg";
import { NavItem } from "../shared/Navitem";
import { Btnlink } from "../shared/Btnlink";
import { useThemeStore } from "../../store/Themestore";

 export const navItems = [
  { href: "#", text: "Home" },
  { href: "#Services", text: "Services" },
  { href: "#about-us", text: "About Us" },
  { href: "#pricing", text: "Pricing" },
  
];

export const Navbar = () => {
  const {toggleTheme,theme}=useThemeStore();
  return (
    <header className="absolute inset-x-0 top-0 z-50 py-6">
      <Container>
        <nav className="w-full flex justify-between items-center">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <img src={logo} alt="Tanishk logo" className="w-14 h-14" />
            <div className="text-lg font-semibold text-heading-1">ElevateAI</div>
          </a>

          {/* Nav Items */}
          <ul className="flex gap-x-6 text-lg text-heading-2">
            {navItems.map((item, key) => (
              <NavItem href={item.href} text={item.text} key={key} />
            ))}
          </ul>
        <div className="lg:min-w-max flex items-center sm:w-max w-full pb-6 lg:pb-0 border-box
        border-box-border lg:border-0 px-6 lg:px-0">

         <Btnlink text="Get Started" href="#cta" className=""/>

        </div>
       <div className="min-w-max flex item-center gap-x-3">
         <button  onClick={toggleTheme} className="outline-hidden flex relative text-heading-2 rounded-full p-2 lg:p-3 border border-box-border cursor-pointer">
        
            {theme==="dark" ? (<svg 
  xmlns="http://www.w3.org/2000/svg" 
  className="h-6 w-6" 
  fill="none" 
  viewBox="0 0 24 24" 
  stroke="currentColor" 
  strokeWidth="2"
>
  <path 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    d="M12 3v1m0 16v1m8.66-12.66l-.7.7M5.34 18.36l-.7.7M21 12h-1M4 12H3m16.36 6.36l-.7-.7M6.34 6.34l-.7-.7M16 12a4 4 0 11-8 0 4 4 0 018 0z" 
  />
   </svg>
): (<svg 
  xmlns="http://www.w3.org/2000/svg" 
  className="h-6 w-6" 
  fill="none" 
  viewBox="0 0 24 24" 
  stroke="currentColor" 
  strokeWidth="2"
>
  <path 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    d="M12 3v1m0 16v1m8.66-12.66l-.7.7M5.34 18.36l-.7.7M21 12h-1M4 12H3m16.36 6.36l-.7-.7M6.34 6.34l-.7-.7M16 12a4 4 0 11-8 0 4 4 0 018 0z" 
  />
</svg>
)}
         </button>
       </div>
        </nav>
      </Container>
    </header>
  );
};