import logo from "../assets/codeoceans-logo.png"
export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-cyan-300/10 px-4 py-10 text-center sm:px-6">
      <img
        src={logo}
        alt="CodeOceans"
        className="mx-auto mb-4 h-12 w-12 object-contain opacity-80"
        width={48}
        height={48}
      />
      <p className="text-sm text-slate-400">
        CodeOceans | Built with React + Tailwind
      </p>
      <p className="mt-2 text-sm text-slate-500" dir="rtl">
        ساخته شده برای تمرین، یادگیری و انتشار روی GitHub
      </p>
    </footer>
  )
}
