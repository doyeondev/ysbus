import { useState } from 'react'
import DarkModeToggleButton from './dark-mode-toggle-button'

export default function Header(): JSX.Element {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false)

  const toggleDarkMode = () => {
    const newMode = !isDarkMode
    setIsDarkMode(newMode)
    document.documentElement.classList.toggle('dark', newMode)
  }

  return (
    <>
      <header className="body-font fixed h-[60px] w-full bg-transparent bg-transparent px-4 py-2 text-gray-600 sm:px-10">
        <div className="mx-auto flex h-full flex-wrap items-center md:flex-row">
          <div className="flex flex-wrap place-content-center items-center gap-2">
          </div>
          <nav className="ml-auto flex flex-wrap items-center justify-center text-base">
            <div className="ml-auto flex gap-x-5">
              <DarkModeToggleButton toggleDarkMode={toggleDarkMode} />
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
