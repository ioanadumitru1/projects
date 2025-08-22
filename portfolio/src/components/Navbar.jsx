import { useEffect, useState } from "react";

const Navbar = () => {
  let [activeLink, setActiveLink] = useState("#home");
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about-me", "projects", "contact"];

      // Find the current scroll position
      const currentScroll = window.scrollY;

      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section) {
          // Get the top position of the section relative to the viewport
          const sectionTop = section.offsetTop - 100; // Subtract a small offset
          const sectionHeight = section.offsetHeight;

          // Check if the current scroll position is within the section
          if (
            currentScroll >= sectionTop &&
            currentScroll < sectionTop + sectionHeight
          ) {
            setActiveLink(`#${sectionId}`);
            break; // Exit the loop once the active section is found
          }
        }
      }
    };

    // Add event listener
    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <>
      <nav>
        <ul>
          <li className={activeLink === "#home" ? "active" : ""}>
            <a href="#home">HOME</a>
          </li>
        </ul>
        <ul>
          <li className={activeLink === "#about-me" ? "active" : ""}>
            <a href="#about-me">ABOUT ME</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="#projects">PROJECTS</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="#contact">CONTACT</a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
