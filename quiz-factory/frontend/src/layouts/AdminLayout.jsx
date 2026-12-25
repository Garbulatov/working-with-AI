// Шапка с меню, общая для всех экранов.
import { Link, NavLink, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <>
      <header className="topbar">
        <Link to="/" className="logo">⚡ Квиз-фабрика</Link>
        <nav>
          <NavLink to="/" end>Старт</NavLink>
          <NavLink to="/trends">Тренды</NavLink>
          <NavLink to="/quizzes">Квизы</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
    </>
  );
}
