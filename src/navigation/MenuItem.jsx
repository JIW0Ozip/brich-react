import { NavLink, useMatch, useResolvedPath } from "react-router-dom";

export default function MenuItem({ to, children, liClassName = "" }) {
  const resolved = useResolvedPath(to);
  const match = useMatch({ path: resolved.pathname, end: false });

  return (
    <li className={`${liClassName} ${match ? "menu-selected" : ""}`}>
      <NavLink to={to}>{children}</NavLink>
    </li>
  );
}
