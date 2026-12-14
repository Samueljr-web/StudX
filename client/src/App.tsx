import { useState } from 'react'
import { Footer } from './components/footer'
import { Navbar, type View } from './components/navbar'
import { Student } from './features/book/student'
import { TransportProvider } from './features/book/transport-provider'

function App() {
  const [view, setView] = useState<View>('student')

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar view={view} onChange={setView} />
      {view === 'student' ? <Student /> : <TransportProvider />}
      <Footer />
    </div>
  )
}

export default App
