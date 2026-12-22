import Link from "next/link";

export default function NotFound() {
  return (
    <div className="sheet">
      <h1>This hanger is empty</h1>
      <p>The page you were looking for isn’t here. Everything we have is on the rail.</p>
      <Link className="button" href="/">Go to the rail</Link>
    </div>
  );
}
