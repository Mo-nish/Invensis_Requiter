import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Loader } from '@react-three/drei'
import Scene3D from './components/Scene3D'
import Overlay from './components/Overlay'
import './App.css'

export default function App() {
  const [activePanel, setActivePanel] = useState<'home' | 'features' | 'stats'>('home')

  return (
    <div className="app">
      <Canvas
        className="canvas"
        camera={{ position: [0, 1.2, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#0a0a0f']} />
        <Suspense fallback={null}>
          <Scene3D activePanel={activePanel} />
        </Suspense>
      </Canvas>

      <Overlay activePanel={activePanel} onPanelChange={setActivePanel} />
      <Loader containerStyles={{ background: '#0a0a0f' }} />
    </div>
  )
}
