import pretty from './../../../assets/prettybg.png'

export function Comm() {
  return (
    <main className="py-4.5">
        <div className={`flex flex-col items-center justify-center h-150 w-min-screen bg-top-left bg-size-[200px] bg-[#6952F5]`} style={{backgroundImage:`url(${pretty})`}}>
          <p className='font-medium text-[50px]'>Навигация и помощь по работе в сервисах</p>
          <div className="flex flex-row justify-around">
            <div className='flex flex-row items-center gap-5 px-4'>
                <p className='bg-white text-blue-600 rounded-3xl px-3.5 py-6 text-[36px] font-bold w-auto h-[67px] flex items-center justify-center'>VK TEAMS</p>
            </div>
            <div className='flex flex-row items-center gap-5 '>
                <p className='bg-white text-blue-600 rounded-3xl px-3.5 py-6 text-[36px] font-bold w-auto h-[67px] flex items-center justify-center'>VK WORKSPACE</p>
            </div>
          </div>
        <p className='font-medium text-[50px]'>c помощью чата</p>
        </div>
    </main>
  )
}

