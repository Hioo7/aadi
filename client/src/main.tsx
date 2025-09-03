import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { RecoilRoot } from 'recoil'
import { Header } from './components/header.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
       <RecoilRoot>
        <Header/>
         <App />
       </RecoilRoot>
  </StrictMode>,
)
