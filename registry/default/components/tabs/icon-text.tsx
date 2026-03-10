import { BookIcon, Turntable, SprayCan } from "lucide-react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs/base";

const tabs = [
  {
    name: "4 Elememts",
    value: "all",
    icon: BookIcon,
    content: (
      <>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quidem in,
        consequatur{" "}
        <span className="text-primary font-bold">
          inventore nihil cum dicta repellat
        </span>
        temporibus numquam vel. Ducimus illum accusamus temporibus odit ut
        voluptate odio nulla quibusdam totam.
      </>
    ),
  },
  {
    name: "Turntablism",
    value: "favorites",
    icon: Turntable,
    content: (
      <>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorum
        reprehenderit aspernatur sed asperiores ratione repudiandae doloremque
        modi eligendi impedit. Consectetur neque eius illum, tenetur quis
        deleniti labore est optio minima.
      </>
    ),
  },
  {
    name: "Graffiti",
    value: "graffiti",
    icon: SprayCan,
    content: (
      <>
        lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore ducimus
      </>
    ),
  },
];

const IconTextDemo = () => {
  return (
    <div className="w-full max-w-md">
      <Tabs defaultValue="explore" className="gap-4">
        <TabsList className="group-data-[orientation=horizontal]/tabs:h-fit bg-stone-200">
          {tabs.map(({ icon: Icon, name, value }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="flex flex-col min-w-24 items-center gap-1 px-2.5 sm:px-3 [&_svg]:size-6"
            >
              <Icon />
              {name}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <p className="text-muted-foreground text-md">{tab.content}</p>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default IconTextDemo;
