import { RouterProvider } from 'react-router-dom'
import { router } from './routes/router'
import { useAppSelector } from './features/theme/themeslice'

const App = () => {
  const themeMode = useAppSelector((state) => state.theme.mode);

  return (
    <div className={themeMode === 'dark' ? 'dark' : ''}>
      <RouterProvider router={router} />
    </div>
    )
}

export default App
