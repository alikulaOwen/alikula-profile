import Navbar from "@/components/navbar";
import Intro from "@/components/sections/intro";

export function App() {
  return (
    <main className="app flex flex-col items-center bg-background text-foreground min-h-screen">
      <Navbar/>
      {/* section: me or profile intro */}
      <Intro/>

      {/* section: Experience && Education + Certifications */}

      {/* section: Projects */}

      {/* section: Skills */}

      {/* section: Contact Me */}
    </main>
  );
}

export default App;
