import Story from './../../../assets/Story.png'

export function Hero() {
  return (
    <main className="">
      <div className="overflow-hidden relative flex flex-col justify-end h-150 w-min-screen bg-[#2C292A]">
        <div className="absolute top-0 left-20 mt-8">
            <h1 className="text-white text-left text-[50px] font-bold">ИИ помощник "Аянчик"</h1>
            <img
              src={Story}
              className="absolute right-0 max-w-sm "
            />
        </div>
        <img
          src="dog.png"
          alt="Dog Bot Character" 
          className="absolute bottom-10 right-0 h-120 w-auto z-10 transform translate-x-10 translate-y-10"
        />
        <div className="absolute -bottom-25 flex flex-col items-center justify-end w-340 h-170 bg-[#6952F5]/10 rounded-t-full">
          <div className="flex flex-col items-center justify-end w-240 h-120 bg-[#6952F5]/15 rounded-t-full">
            <div className="flex flex-col items-center justify-end w-140 h-70 bg-[#6952F5]/20 rounded-t-full" />
          </div>
        </div>
      </div>
    </main>
  )
}

