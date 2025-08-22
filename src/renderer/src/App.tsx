import { Button } from '@mui/material'
import Versions from './components/Versions'
import { useEffect, useState } from 'react'

function App(): React.JSX.Element {
  const [udpRunning, setUdpRunning] = useState(false)

  const ipcHandle = (): void => window.electron.ipcRenderer.send('open-server')

  useEffect(() => {
    // 初回状態取得
    window.electron.ipcRenderer.invoke('get-udp-status').then(setUdpRunning)
    // 状態変化イベント受信
    const listener = (_: any, data: { running: boolean }) => setUdpRunning(data.running)
    window.electron.ipcRenderer.on('udp-status', listener)
    return () => {
      window.electron.ipcRenderer.removeListener('udp-status', listener)
    }
  }, [])

  return (
    <>
      <Button variant='contained' onClick={ipcHandle} disabled={udpRunning}>
        Open server
      </Button>
      <div>UDPサーバー: {udpRunning ? '起動中' : '停止中'}</div>
      <Versions />
    </>
  )
}

export default App
