function Footer() {
  return (
    <footer className="footer footer-center bg-slate-800 text-white p-4 text-center">
      <aside>
        <p>Copyright © {new Date().getFullYear()} Habit Tracker</p>
      </aside>
    </footer>
  );
}

export default Footer;