export default function Footer() {
  return (
    <footer className="mt-12 bg-ink py-10 text-center text-sm text-silver-300">
      <p className="font-serif text-2xl text-white">SilverAura</p>
      <p className="mt-2">Pure 925 sterling silver jewellery</p>
      <p className="mt-4">© {new Date().getFullYear()} SilverAura. All rights reserved.</p>
    </footer>
  );
}
