import TextType from "@/components/TextType";

const navlinks = [
  { name: "Me", href: "#intro" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  return (
    <nav className="flex  justify-between p-2 w-[75vw] border border-foreground/10 bg-foreground/2 backdrop-blur-md rounded-lg my-5 items-center fixed top-0 z-50">
      {/* Navbar with links to sections */}
      {/* centered and glassmorphism style */}

      {/* logo or name */}
      <div>
        <TextType
          text={"alikula."}
          typingSpeed={85}
          pauseDuration={2000}
          showCursor={true}
          cursorCharacter="|"
          className="font-bold text-xl"
        />
      </div>

      <ul className="nav-links flex gap-6">
        {
            navlinks.map((link) => (
              <li key={link.href}  className="hover:bg-primary py-2 px-4 rounded-lg transition-colors duration-300 hover:text-accent" >
                <a href={link.href} className="underline">{link.name}</a>
              </li>
            ))
        }
      </ul>
    </nav>
  );
};

export default Navbar;
