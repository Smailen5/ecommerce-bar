"use client"
import { Button } from '@/components/ui/button';

export default function Home() {

  const handleClick = ()=>{
    console.log("click")
  }
  return (
    <div>
      <Button onClick={handleClick}>Click me</Button>
    </div>
  );
}
