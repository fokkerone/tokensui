import { BookIcon, GiftIcon, HeartIcon, School } from "lucide-react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs/base";

const tabs = [
  {
    name: "Home",
    value: "all",
    icon: School,
    content: (
      <>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Maxime eveniet
      </>
    ),
  },
  {
    name: "Favorites",
    value: "favorites",
    icon: HeartIcon,
    content: (
      <>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque, alias
        vitae! Dolores, ex. Non magnam nesciunt distinctio sapiente hic deserunt
        odit dolore temporibus, numquam cumque ratione impedit! Nobis, excepturi
        enim?
      </>
    ),
  },
  {
    name: "Secondary",
    value: "surprise",
    icon: GiftIcon,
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
        <TabsList className="group-data-[orientation=horizontal]/tabs:h-fit">
          {tabs.map(({ icon: Icon, name, value }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="flex flex-col min-w-24 items-center gap-1 px-2.5 sm:px-3"
            >
              <Icon className="w-12 h-12!" />
              {name}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <p className="text-muted-foreground text-sm">{tab.content}</p>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default IconTextDemo;
