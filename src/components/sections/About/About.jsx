import Your from './../../../assets/Your.png'

export function About() {
  return (
    <section id="about">
      <div className="flex flex-col justify-between h-150 w-min-screen bg-[#2C292A] rounded-3xl relative px-16 py-8">
        <p className="text-[60px]">
          Всегда под рукой
        </p>
        <img
          src={Your}
          className="absolute right-0 w-[900px] h-[250px] -top-2"
        />
        <div className="flex flex-row mt-12 ">
        <div className='flex flex-col flex-1 gap-[60px]'>
          <div className='flex flex-row items-center gap-5'>
            <p className='bg-white/15 rounded-3xl px-3.5 py-6 text-[36px] font-medium w-[67px] h-[67px] flex items-center justify-center'>1</p>
            <p className='text-2xl'>ИИ - помощник</p>
          </div>
          <div className='flex flex-row items-center gap-5 '>
            <p className='bg-white/15 rounded-3xl px-3.5 py-6 text-[36px] font-medium w-[67px] h-[67px] flex items-center justify-center'>1</p>
            <p className='text-2xl'>Трекер</p>
          </div>
        </div>
        <div className='flex flex-col flex-1 gap-[60px]'>
          <div className='flex flex-row items-center gap-5'>
            <p className='bg-white/15 rounded-3xl px-3.5 py-6 text-[36px] font-medium w-[67px] h-[67px] flex items-center justify-center'>1</p>
            <p className='text-2xl'>Календарь</p>
          </div>
          <div className='flex flex-row items-center gap-5'>
            <p className='bg-white/15 rounded-3xl px-3.5 py-6 text-[36px] font-medium w-[67px] h-[67px] flex items-center justify-center'>1</p>
            <p className='text-2xl'>Удобство</p>
          </div>
        </div>
        </div>
        <div></div>
      </div>
    </section>
  )
}

