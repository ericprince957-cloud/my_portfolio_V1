"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
export default function ThemeToggle({compact=false}:{compact?:boolean}) {
 const [theme,setTheme]=useState<"light"|"dark">("light");
 useEffect(()=>{const saved=localStorage.getItem("vc-theme");const next=saved==="dark"?"dark":"light";setTheme(next);document.documentElement.dataset.theme=next},[]);
 function toggleTheme(){const next=theme==="light"?"dark":"light";setTheme(next);document.documentElement.dataset.theme=next;localStorage.setItem("vc-theme",next)}
 return <button type="button" onClick={toggleTheme} aria-label={theme==="light"?"Switch to dark mode":"Switch to light mode"} title={theme==="light"?"Switch to dark mode":"Switch to light mode"} className={`inline-flex items-center justify-center gap-2 rounded-full border border-line text-subtle transition hover:border-gold/50 hover:text-gold ${compact?"h-10 w-10":"px-3 py-2 text-xs font-medium"}`}>{theme==="light"?<Moon size={16}/>:<Sun size={16}/>} {!compact&&<span>{theme==="light"?"Dark mode":"Light mode"}</span>}</button>
}
