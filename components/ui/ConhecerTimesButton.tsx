// components/ConhecerTimesButton.tsx

import { Button } from "@/components/ui/button"
import Link from "next/link"

export function ConhecerTimesButton() {
  return (
    <Button
      variant="outline"
      size="lg"
      className="px-8 py-3 text-white bg-transparent border-white hover:bg-white hover:text-foreground"
      asChild
    >
      <Link href="#times" scroll={true}>
        Conhecer Times
      </Link>
    </Button>
  )
}
