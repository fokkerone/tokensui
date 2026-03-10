"use client";

import { useLayoutEffect, useRef, useState } from "react";

import { motion } from "motion/react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs/radix";

const tabs = [
  {
    name: "Explore",
    value: "explore",
    content: (
      <>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Maxime eveniet
        nostrum culpa, magni minus, a fuga temporibus facere placeat dolorem
        optio numquam. Cum totam ut, alias dignissimos perferendis labore
        ratione?
      </>
    ),
  },
  {
    name: "Favorites",
    value: "favorites",
    content: (
      <>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore ducimus
        molestias adipisci, neque voluptatem mollitia.
      </>
    ),
  },
  {
    name: "Surprise Me",
    value: "surprise",
    content: (
      <>
        Minilorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
        ducimus
      </>
    ),
  },
];

const AnimatedUnderlineTabsPattern = () => {
  const [activeTab, setActiveTab] = useState("explore");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const activeIndex = tabs.findIndex((tab) => tab.value === activeTab);
    const activeTabElement = tabRefs.current[activeIndex];

    if (activeTabElement) {
      const { offsetLeft, offsetWidth } = activeTabElement;

      setUnderlineStyle({
        left: offsetLeft,
        width: offsetWidth,
      });
    }
  }, [activeTab]);

  return (
    <div className="w-full max-w-md p-12">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="gap-4">
        <TabsList className="bg-transparent! relative rounded-none border-b p-0">
          {tabs.map((tab, index) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              className="bg-background dark:data-[state=active]:bg-background relative z-10 rounded-none border-0 data-[state=active]:shadow-none!"
            >
              {tab.name}
            </TabsTrigger>
          ))}

          <motion.div
            className="bg-primary absolute bottom-0 z-20 h-0.5"
            layoutId="underline"
            style={{
              left: underlineStyle.left,
              width: underlineStyle.width,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 40,
            }}
          />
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

export default AnimatedUnderlineTabsPattern;
