import './App.css'
import ChatWindow from './components/ChatWindow'

function App() {
  return (
    <div style={{
      height: '100vh', 
      padding: '20px',
      background: 'linear-gradient(135deg, #FFF7F5 0%, #F5F5F5 100%)', 
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden'
    }}>
      <ChatWindow />
    </div>
  )
}

export default App
