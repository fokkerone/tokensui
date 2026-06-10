"use client";

// Assuming you have Avatar components
import { Button } from "@/registry/default/ui/button/base";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card/base";

import { CirclePlay, Baby } from "lucide-react";

export default function DemoCardBanner() {
  return (
    <Card className="w-full max-w-2xl bg-muted py-10 text-center shadow-none">
      <CardHeader className="px-8">
        <CardTitle className="mb-2 font-medium text-4xl tracking-tight">
          This is a banner card
        </CardTitle>
        <CardDescription className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground">
          This card is designed to be visually appealing and easily noticeable,
          making it perfect for grabbing users' attention.
        </CardDescription>
      </CardHeader>
      <CardContent className="mx-auto mt-4 flex flex-row gap-2 px-8">
        <Button size="lg">
          CTA Button
          <Baby />
        </Button>
        <Button size="lg" variant="outline">
          Get a demo <CirclePlay />
        </Button>
      </CardContent>
    </Card>
  );
}
