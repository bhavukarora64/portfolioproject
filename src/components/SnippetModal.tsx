import { useEffect, useState } from "react";
import { Cross } from "lucide-react";
import CodeBlock from "./CodeBlock";

// @ts-expect-error: Props are decided
export default function SnippetModal(props) {
  const [animateClass, setAnimateClass] = useState("slide-out");
  const [show, setShow] = useState(props.snippetVisible);
  const data = props.snippetData


  useEffect(() => {
    if (props.snippetVisible) {
      setShow(true); 
      setAnimateClass("slide-out");
    } else {
      setAnimateClass("slide-in");
      setTimeout(() => setShow(false), 150);
    }
  }, [props.snippetVisible]);


  return (
    <>
      <style>{`
        @keyframes slide-out {
          0% { transform: translateY(100%); }
          100% { transform: translateY(0%); }
        }
        @keyframes slide-in {
          0% { transform: translateY(0%); }
          100% { transform: translateY(100%); }
        }
        .slide-out {
          animation: slide-out 0.15s ease-in-out forwards;
        }
        .slide-in {
          animation: slide-in 0.15s ease-in-out forwards;
        }
      `}</style>

      {show && (
        <div className="fixed flex justify-center items-center inset-0 bg-black/50 z-90" onClick={() => props.setSnippetVisible(false)}>
        <div 
          onClick={(e) => e.stopPropagation()} 
          className={`overflow-y-auto w-[90%] sm:w-[80%] md:w-[70%] xl:w-[50%] 2xl:w-[45%] 
                      h-[80%] xl:h-[70%] bg-white p-4 rounded-2xl ${animateClass}`}
        >
            <div
              className="flex justify-end cursor-pointer"
              onClick={() => props.setSnippetVisible(false)}
            >
              <h1 className="text-2xl">X</h1>
            </div>

            <div className="grid grid-cols-12 pb-4">
              <img
                src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcR5U16C8yXgBpl7-Bc7Itjx3_LRl425zINA&s'
                className="col-span-1 px-4 w-36 h-auto rounded-xl object-cover"
              />
              <div className="col-span-11 flex flex-col justify-center">
                <h1 className="text-2xl">{data.title}</h1>
                <p className="text-md text-blue-600">{data.description}</p>
              </div>
            </div>
            
            <div className="mx-8">
            <CodeBlock
                code={data.code}
            />
            </div>

            <h1 className="text-2xl font-bold mx-8 mt-6">
                Usage
            </h1>

            
            {data.steps.map((element, index) => (
              <div key={index} className="mx-8 mt-6">
                <h1 className="text-xl font-medium mb-2">
                  {index + 1}. {element.description}
                </h1>
                <CodeBlock code={element.code} />
              </div>
            ))}
            <div> 
              <h1 className="text-2xl font-bold mx-8 mt-6">
                Visual Presentation
              </h1>
              <div className="flex justify-center items-center">
                <img src={data.screenshot} />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
