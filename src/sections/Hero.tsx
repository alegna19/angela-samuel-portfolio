import profilePhoto from "../assets/images/profile.jpg";
import developerDesk from "../assets/images/developer-desk.png";

const Hero = () => {
  return (
    <section id="hero" className="mt-8 bg-[#73938b]">
      <div className="mx-auto flex max-w-6xl items-center px-10 py-20">
        <div className="w-1/2">
          <div className="mt-3 inline-block bg-[#f2e3c4] px-6 py-3 shadow-md">
            <h1 className="text-6xl font-lobster">Angela Samuel</h1>
          </div>
          <h2 className="mt-4 text-6xl font-serif">Software Engineer</h2>
          <p className="mt-5 text-lg font-medium text-[#342d26]">
            Building web experiences with React & TypeScript
          </p>
          <a
            href="#projects"
            className="mt-8 inline-block bg-[#c65f32] px-6 py-3 font-medium text-[#f7edda] shadow-md"
          >
            View My Work
          </a>
        </div>
        <div className="relative h-[420px] w-1/2">
          <div className="absolute top-0 right-8">
            <div className="relative rounded-full bg-[#f2e3c4] p-3 shadow-md">
              <img
                src={profilePhoto}
                alt="Angela Samuel"
                className="h-80 w-80 rounded-full object-cover object-[center_25%]"
              />
              <div className="absolute -top-4 -right-12 rounded-full bg-[#f2e3c4] px-5 py-3 shadow-md">
                <span className="font-serif text-2xl">Hello!</span>
              </div>
            </div>
          </div>
          <img
            src={developerDesk}
            alt="Retro Developer Desk"
            className="absolute top-48 left-8 w-96"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
