import React, { useEffect } from "react";

import Editor from "@monaco-editor/react";
import { useState } from "react";

import type { Language } from "./types/languages";
import { LanguageProvider, useLanguage } from "./context/language";

interface LanguageButtonType extends React.ComponentProps<'button'> {
  lng: Language,
  alias?: string
}

const LanguageButton: React.FC<LanguageButtonType> = ({ lng, alias, className, ...rest }) => {

  const { language, setLanguage } = useLanguage();

  return (
    <button {...rest}
      className={`${lng === language ? "bg-neutral-600! text-white" : ""} ${className} 
        py-2 px-4 text-xl rounded-lg border-1 border-neutral-600 capitalize`}
      onClick={() => { setLanguage(lng) }}>
      {alias ? alias : lng}
    </button>
  )
}

function App() {

  const [code, setCode] = useState<any>("");

  const submitCode = () => {
    //add the logic later
    console.log(code);
  }

  return (
    <LanguageProvider>
      <div className="App px-4 py-6">
        <div className="flex justify-between">
          <div className="mb-4 flex gap-4">
            <LanguageButton lng={'python'} />
            <LanguageButton lng={'cpp'} alias="c++" />
            <LanguageButton lng={'java'} />
          </div>
          <div className="flex mb-5">
            <button className="py-2 p-4 bg-blue-700 rounded-lg text-white text-xl">Submit</button>
          </div>
        </div>
        <Editor
          value={code}
          onChange={(e) => { setCode(e); console.log(e) }}
          height="90vh"
          defaultLanguage="python"
          theme="vs-dark"
          defaultValue="//some comment" />
      </div>
    </LanguageProvider>

  )
}

export default App
