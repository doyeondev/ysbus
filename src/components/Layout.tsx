import { ReactNode } from 'react'
import Header from './Header'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps): JSX.Element {
  return (
    <div className="bg-transparent">
      <Header />
      <div className="h-auto">{children}</div>
    </div>
  )
}
