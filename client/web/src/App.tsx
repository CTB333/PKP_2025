import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import "./App.css";
import RootNavigation from "./navigation/RootNavigation";
import { GlobalProviders } from "./providers";

function App() {
  return (
    <GlobalProviders>
      <RootNavigation />
    </GlobalProviders>
  );
}

export default App;
