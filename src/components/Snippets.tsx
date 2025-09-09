{/* @ts-expect-error: Props are decided */}
export default function Snippets(props){

  const snippets = [
    {
      id: 1,
      title: "Typography Logo",
      description: "Creative logo concepts blending typography and symbols.",
      screenshot: "https://res.cloudinary.com/deljwxfuf/image/upload/v1757021725/Screenshot_2025-09-04_at_23.31.59_ibivvo.png",
      code: `import { typographylogo } from "typographylogo";
export default function App() {
  return (
    <typographylogo
      letters={["H", "E", "L", "L", "O", "!"]}
      lettersStyle={[
        "hover:text-red-500",
        "hover:text-green-500",
        "hover:text-blue-500",
        "hover:text-purple-500",
        "hover:text-yellow-500",
        "hover:text-pink-500",
      ]}
      icons={[
        "/wolf.svg",
        "/star.svg",
        "/sun.svg",
        "/rose.svg",
        "/lion.svg",
        "/squid.svg",
      ]}
      lastNames={["Hello", "Hallo", "Bonjour", "Hi"]}
      animationInterval={3000}
    />
  );
}`,
      steps: [{
        description: "Install react-typography-logo npm package",
        code: `npm i typographylogo` 
      },
      {
        description: "Use toast in your app",
        code: `import { typographylogo } from "typographylogo";`
      },
    ]
    },
    {
      id: 2,
      title: "Hello animation",
      description: "Animated hello in 3D.",
      screenshot:"https://res.cloudinary.com/deljwxfuf/image/upload/v1757023374/4cd3d38d-a415-4c35-9d32-70fa61c5235b.png",
      code: `import { Hello } from "hello_animation";
export default function App() {
  return (
    <div className="flex flex-col items-center mt-20">
      {/* Default usage */}
      <Hello />

      {/* Custom emoji + color */}
      <Hello
        emoji="🔥"
        text="Hey"
        extendedText="yyyy!"
        colorClass="text-red-500"
      />
    </div>
  );
}`,
      steps: [{
        description: "Install hello animation npm package",
        code: `npm i hello_animation` 
      },
      {
        description: "Use animation in your app",
        code: `import { hello } from "hello_animation";`
      },
    ]
    },
    
  ];

  return(
      <>
      <style>{`
        @keyframes slide{
          0% {
            transform: translateY(-50%)
          }
          100% {
            transform: translateY(0%)
          }
        }
        
      .slide{
        animation: slide 1s ease-in-out;
      }
      `}</style>
          <div id="project-section" className='grid grid-cols-12 gap-8 justify-center mx-16 xl:36 2xl:mx-54 pt-24'>
          <h1 className='col-span-12 text-5xl  md:text-7xl font-bold text-center mb-16 slide'>Snippets</h1>
          {snippets.map((element, index) => {
              return (
              <div key={index} className='group relative z-10 col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3 mx-5 sm:mx-0'>
                <div onClick={()=> clickhandler(element)} className='bg-white border-2 border-black drop-shadow-xl shadow-black flex items-center w-full h-full rounded-2xl gap-2 p-4 transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1'>                      
                  <img src='https://www.svgrepo.com/show/327388/logo-react.svg' className='w-20 h-20 rounded-full' />
                    <div className='flex flex-col'>
                      <p className='font-bold text-xl'>{element.title}</p>
                      <p className='text-blue-600 text-sm pl-1'>{element.description}</p>
                    </div>
                </div>

                <div className='absolute top-0 left-0 w-full h-full rounded-2xl bg-yellow-500 border-2 border-black -z-10 transition-all duration-300 group-hover:left-2 group-hover:top-2'></div>

                <div className='absolute top-0 left-0 w-full h-full rounded-2xl bg-purple-500 border-2 border-black -z-20 transition-all duration-300 group-hover:left-4 group-hover:top-4'></div>
              </div>
              )})}
          </div>
      </>
  )
 
    function clickhandler(element:any){     
      console.log(element)
      props.setSnippetVisible((prevValue:boolean) => !prevValue)
      props.setSnippetData(element)
  }
}