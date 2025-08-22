import { Container } from "../shared/container";
import  logo from "../../assets/image.svg";
import { navItems } from "./Navbar";
import { NavItem } from "../shared/Navitem";

 

 export const Footer=() => {

    return(

      <footer className="relative pt-28 rounded-t-2xl bg-box-bg">

     <Container className="pb-8">
      <div className=" flex flex-col md:flex-row md:justify-between md:items-center w-full">
         <div className="flex items-center gap-3 mb-4 md:mb-0">
            <img src={logo} className="w-7 h-7" alt="ElevateAI Logo"/>
            <span className="text-lg font-semibold text-heading-1">ElevateAI</span>
         </div>


      
      <ul className="flex gap-10 md:gap-16 lg:gap-28 text-heading-1">
         {navItems.map((item,key)=>(
          <NavItem key={key} href={item.href} text={item.text}/>
         
         ))}
      </ul>
    </div>
     </Container>

      </footer>


    );

 };