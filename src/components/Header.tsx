const Header = () => {
  return (
    <header className=" mx-auto mt-8 max-w-6xl px-6">
      <nav className="flex items-center justify-between rounded-lg border border-[#b8a17a] bg-[#f2e3c4] px-8 py-4 shadow-sm">
        <div className="text-[1.2rem]">Angela Samuel</div>
        <div className="flex gap-6">
          <a className="flex gap-8 text-[1.2rem] font-medium" href="#about">
            About
          </a>
          <a
            className="flex gap-8 text-[1.2rem] font-medium"
            href="#experience"
          >
            Experience
          </a>
          <a className="flex gap-8 text-[1.2rem] font-medium" href="#projects">
            Projects
          </a>
          <a className="flex gap-8 text-[1.2rem] font-medium" href="#contact">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
