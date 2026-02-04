export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">
          © {new Date().getFullYear()} Farmácia. Todos os direitos reservados.
        </p>

        <span className="text-sm">
          Desenvolvido para fins educacionais
        </span>
      </div>
    </footer>
  );
}
