import { useState } from "react";
import { Link } from "react-scroll";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="flex justify-between items-center px-6 py-4">
        <h1 className="text-xl font-bold">DreamChapters</h1>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>

        <div className="hidden md:flex gap-6 font-medium">
          {[
            "home",
            "services",
            "client testimonials",
            "about us",
            "contact us",
          ].map((section) => (
            <Link
              key={section}
              to={section}
              smooth
              duration={500}
              className="cursor-pointer capitalize"
            >
              {section}
            </Link>
          ))}
        </div>
      </div>

      {isOpen && (
        <div className="flex flex-col items-center bg-gray-100 md:hidden">
          {[
            "home",
            "services",
            "client testimonials",
            "about us",
            "contact us",
          ].map((section) => (
            <Link
              key={section}
              to={section}
              smooth
              duration={500}
              className="py-3 w-full text-center border-b capitalize"
            >
              {section}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
