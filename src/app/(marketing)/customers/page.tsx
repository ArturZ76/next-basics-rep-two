import type { Metadata } from "next";


//pages metadata are more important than layout
export const metadata: Metadata ={
  title: "Best customers ever :-)"
}

export default function Customer() {
  return (
    <div>Customer page</div>
  )
}
