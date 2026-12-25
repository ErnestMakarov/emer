import { useState } from 'react'

const colors = [
  { name: 'Dark Blue', value: '#011F4B' },
  { name: 'Cloud White', value: '#8995A5' },
  { name: 'Bordeaux', value: '#680D28' },
  { name: 'Tiffany Blue', value: '#0ABAB5' },
  { name: 'Green', value: '#00674F' },
  { name: 'Dark Rose', value: '#720B53' },
  { name: 'Dark Grey', value: '#222' },
  { name: 'Midnight', value: '#343B50' },
]

export default function Settings() {
  const [selectedColor, setSelectedColor] = useState(
    () => localStorage.getItem('workspaceColor') || '#011F4B'
  )

  function changeColor(color: string) {
    setSelectedColor(color)

    localStorage.setItem('workspaceColor', color)

    window.dispatchEvent(
      new CustomEvent('workspaceColorChange', {
        detail: color,
      })
    )
  }

  return (
    <section className='p-4 sm:p-6 lg:p-8 text-white'>
      <h1 className='text-2xl font-bold'>Settings</h1>
      <p className='text-white/50 text-sm mt-1'>Customize your workspace experience.</p>

      <div className="mt-10 max-w-2xl">
        <h2 className='text-lg font-semibold'>Appearance</h2>

        <div className="border border-white/10 rounded-xl p-5 mt-4 bg-black/10">
          <h3 className='font-medium'>Workspace color</h3>
          <p className='text-sm text-white/50 mt-1'>Choose a background color for your workspace.</p>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-4 mt-6">
            {colors.map((color) => (
              <button
                key={color.value} 
                onClick={() => changeColor(color.value)}
                title={color.name}
                aria-label={`Select ${color.name} color`}
                aria-pressed={selectedColor === color.value}
                className={'flex flex-col items-center gap-2 cursor-pointer'}
              >
                <div 
                  style={{ backgroundColor: color.value }}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    selectedColor === color.value
                    ? 'border-white scale-110'
                    : 'border-white/10 hover:border-white/50'
                  }`}
                />

                <span className='text-xs text-white/60'>
                  {color.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}