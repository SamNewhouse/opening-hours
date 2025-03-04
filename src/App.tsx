import { Route, BrowserRouter as Router, Routes } from 'react-router';
import OpeningHours from './OpeningHours';
import Summary from './Summary';

function App() {
  return (
    <Router>
      <Routes>
        {/* Route for the opening hours input page */}
        <Route path="/" element={<OpeningHours />} />
        {/* Route for the summary page displaying selected opening hours */}
        <Route path="/summary" element={<Summary />} />
      </Routes>
    </Router>
  );
}

export default App;
