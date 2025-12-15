import SplitText from "@/components/SplitText";
import { Card } from "../ui/card";
import FallingText from "../FallingText";
import { Button } from "../ui/button";

const Intro = () => {
  // Intro section for profile or about me
  //  background image with overlay text
  // name, title, brief description, and call to action button

  // profile rounded image on left side
  // on right side name, title, brief description, and call to action button(Next section)
  return (
    <section className="intro-section mt-28 flex min-h-screen  w-[75vw]  overflow-hidden">
      {/* image */}
      <div className="h-[calc(100vh-8rem)] w-2/3 border border-green-400 bg-[url(https://fastly.picsum.photos/id/715/200/300.jpg?hmac=jMgGkNrRGTz5pgw27YMTCyozftm33Rw2fPKQU2FypW4)] bg-no-repeat bg-cover bg-center opacity-55 rounded-lg -rotate-15 z-1">
        {/* avatar */}
      </div>
      {/* text content */}
      <div className="flex flex-col justify-start h-[calc(100vh-8rem)] items-start w-1/3 z-2">
        <Card className="p-4 w-full top-1/4 bg-foreground/2 backdrop-blur-xs border border-foreground/2 rounded-lg shadow-lg flex flex-col justify-start items-start">
          <SplitText
            text={"Hello, I'm Alikula"}
            className="text-4xl font-bold mb-4"
          />
          <SplitText
            text={"Software Engineer"}
            className="text-2xl font-semibold mb-4 text-primary"
          />
        </Card>
        <div className="mt-6 flex flex-col gap-6 justify-start items-start border h-auto w-full p-4 bg-foreground/2 backdrop-blur-xs border-foreground/2 rounded-lg shadow-lg hover:h-160">
          {/* intro text */}
          <FallingText
            text="I'm a passionate software engineer who loves coding, creating innovative solutions, and exploring different systems."
            highlightWords={[
              "software engineer",
              "coding",
              "innovative solutions",
              "exploring different systems",
            ]}
            highlightClass="highlighted"
            trigger="hover"
            backgroundColor="transparent"
            wireframes={false}
            gravity={0.56}
            fontSize="1.5rem"
            mouseConstraintStiffness={0.9}
        
          />

          {/* button */}
          <Button className="mt-4">Learn More</Button>
        </div>
      </div>
    </section>
  );
};

export default Intro;
