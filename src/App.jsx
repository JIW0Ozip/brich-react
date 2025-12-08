import "./App.css";
import { UserContext } from "./contexts/UserContext.jsx";
import UserContextProvider from "./contexts/UserContextProvider.jsx";
import AppRouter from "./routers/AppRouter.jsx";

function App() {
  return (
    <>
      <UserContextProvider>
        <AppRouter />
      </UserContextProvider>
    </>
  );
}
export default App;
