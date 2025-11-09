import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import CheckYourResult from './pages/results/CheckYourResult'
import ResultTable from './pages/results/ResultTable'
import ResultScore from './pages/results/ResultScore'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/results/check-your-result" replace />} />
        <Route path="/results/check-your-result" element={<CheckYourResult />} />
        <Route path="/results/table" element={<ResultTable />} />
        <Route path="/results/score" element={<ResultScore />} />
      </Routes>
    </Router>
  )
}

export default App
