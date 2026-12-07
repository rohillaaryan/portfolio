import Link from "next/link";

export default function NavBar() {
  return (
    <div className="nav">
      <Link href="/">Home</Link>
      <Link href="/About">About</Link>
      <Link href="/MySkills">MySkills</Link>
    </div>
  );
}
