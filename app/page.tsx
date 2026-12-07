import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Aryan Rohilla</h1>
      <h3>A little about me</h3>
      <div className="card">
        <p className="about-me">
          I'm a Software Product Engineering student who likes exploring how
          things work and figuring out how to build them myself.
          <br /><br/>
          I've been learning Python and JavaScript, getting into DSA, web
          development, and now backend development as well. <br/><br/>I like
          experimenting with different things, trying out new technologies, and
          occasionally getting stuck trying to understand why something isn't
          working. <br /><br/>
          Apart from coding, I've recently started exploring game development with
          Unity and working on projects with friends. I'm still figuring out what
          I enjoy most, but I know I like building things and learning along the
          way. <br /><br/>
          This portfolio is basically a place to put the things I've been working
          on, the things I've learned, and hopefully a few interesting things I'll
          build along the way.
        </p>
      </div>
      {/* <Link href="/About">About</Link>  */}
    </div>
  );
}
