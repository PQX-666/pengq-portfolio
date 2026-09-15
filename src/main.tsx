import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'
import './styles/shared.css'

// GitHub Pages 项目页在子路径下（BASE_URL = '/pengq-portfolio/'），
// basename 必须跟上，否则路由匹配不到根路径。本地 dev 时 BASE_URL 为 '/'，去掉尾斜杠即空串。
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
