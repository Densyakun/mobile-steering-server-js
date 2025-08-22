import { Button } from '@mui/material'
import Versions from './components/Versions'

function App(): React.JSX.Element {
  const ipcHandle = (): void => window.electron.ipcRenderer.send('open-server')

  return (
    <>
      <Button variant='contained' onClick={ipcHandle}>
        Open server
      </Button>
      <Versions></Versions>
    </>
  )
}

export default App
