export default function Footer() {
  return (
    <footer className="border-t border-line py-10 text-center">
      <div className="mx-auto mb-5 flex h-1.5 w-24 overflow-hidden rounded-full">
        <span className="flex-1 bg-[#1f9d55]" />
        <span className="flex-1 bg-[#f2c230]" />
        <span className="flex-1 bg-[#d8423b]" />
      </div>
      <p className="text-muted">
        Designed and built by <span className="text-accent">Bile Mohammed</span>
      </p>
      <p className="mt-2 text-xs uppercase tracking-widest text-muted">© 2026 Bile Mohammed</p>
    </footer>
  );
}