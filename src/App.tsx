import { BrowserRouter, Route, Routes } from "react-router";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import RoutineDetail from "./pages/RoutineDetail";

const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/sestava/:slug" element={<RoutineDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
